<template>
  <div class="page-container">
    <!-- ローディング状態 -->
    <div v-if="loading" class="loading-container">
      <div class="spinner"></div>
      <p>読み込み中...</p>
    </div>

    <!-- エラー状態 -->
    <div v-else-if="error" class="error-page">
      <!-- 警告バナー -->
      <div class="alert-banner">
        <div class="alert-content">
          <p class="alert-title">エラーが発生しました</p>
          <p class="alert-text">{{ error }}</p>
          <p class="alert-text-en" v-if="isNotFoundError">Please check the URL or scan the QR code again.</p>
          <p class="alert-text-en" v-else-if="isServerError">Server error occurred.</p>
        </div>
      </div>

      <!-- エラー用チケットカード -->
      <div class="content">
        <div class="ticket-card">
          <div class="event-info">
            <p class="event-name">KDIX.Fes 2025</p>
          </div>
          
          <div class="ticket-number-section">
            <p class="ticket-label">デジタル整理券番号</p>
            <p class="ticket-label-en">(Entry eTickets)</p>
            <p class="ticket-number error">?</p>
          </div>

          <div class="ticket-info-row">
            <div class="info-item">
              <p class="info-label">入場可能番号</p>
              <p class="info-label-en">(Admission No.)</p>
              <p class="info-value">?</p>
            </div>
            <div class="divider-vertical"></div>
            <div class="info-item">
              <p class="info-label">待ち時間</p>
              <p class="info-label-en">(Wait Time)</p>
              <p class="info-value">?<span class="min-label">(min.)</span></p>
            </div>
          </div>
        </div>

        <!-- 再読み込みボタン -->
        <button class="update-button" @click="fetchData">
          再読み込み
        </button>

        <!-- 注意事項 -->
        <div class="notice-section">
          <div class="notice-item" v-if="isNotFoundError">
            <span class="notice-bullet">★</span>
            <span class="notice-text">URLが正しいか確認してください。QRコードを再度スキャンしてアクセスしてください。</span>
          </div>
          <div class="notice-item" v-else-if="isServerError">
            <span class="notice-bullet">★</span>
            <span class="notice-text">サーバーで一時的な問題が発生しています。しばらく待ってから再度お試しください。</span>
          </div>
          <div class="notice-item" v-else>
            <span class="notice-bullet">★</span>
            <span class="notice-text">データの取得中にエラーが発生しました。再読み込みボタンを押して再度お試しください。</span>
          </div>
          <div class="notice-item">
            <span class="notice-bullet">★</span>
            <span class="notice-text">問題が解決しない場合は、スタッフにお声がけください。</span>
          </div>
        </div>
      </div>
    </div>

    <!-- データ表示 -->
    <div v-else-if="eventData" class="content">
      <!-- 入場可能バナー（called） -->
      <div class="success-banner" v-if="eventData.status === 'called'">
        <div class="success-content">
          <p class="success-title">ご入場いただけます！</p>
          <p class="success-text">デジタル整理券をスタッフにご提示ください。</p>
        </div>
      </div>

      <!-- 入場済みバナー（entered） -->
      <div class="info-banner" v-else-if="eventData.status === 'entered'">
        <div class="info-content">
          <p class="info-title">入場済み</p>
          <p class="info-text">体験をお楽しみください。</p>
        </div>
      </div>

      <!-- 完了バナー（completed, exited） -->
      <div class="info-banner" v-else-if="eventData.status === 'completed' || eventData.status === 'exited'">
        <div class="info-content">
          <p class="info-title">体験完了</p>
          <p class="info-text">ご来場ありがとうございました。</p>
        </div>
      </div>

      <!-- 待機中バナー（waiting, registered） -->
      <div class="alert-banner" v-else>
        <div class="alert-content">
          <p class="alert-title">ご入場まで、しばらくお待ちください。</p>
          <p class="alert-text" v-if="eventData.queuePosition !== undefined">
            前に<strong>{{ eventData.queuePosition }}組</strong>のお客様がいらっしゃいます。
          </p>
          <p class="alert-text">現在の入場可能状況は、ページを再読み込みすることでご確認いただけます。</p>
          <p class="alert-text-en">Please wait a moment.</p>
        </div>
        <button class="reload-icon" @click="fetchData">
          <span class="reload-symbol">⟳</span>
        </button>
      </div>

      <!-- イベント情報カード -->
      <div class="ticket-card">
        <div class="event-info">
          <p class="event-name">{{ eventData.eventName }}</p>
        </div>
        
        <div class="ticket-number-section">
          <p class="ticket-label">デジタル整理券番号</p>
          <p class="ticket-label-en">(Entry eTickets)</p>
          <p class="ticket-number">{{ eventData.ticketNumber }}</p>
        </div>

        <div class="ticket-info-row">
          <div class="info-item">
            <p class="info-label">入場可能番号</p>
            <p class="info-label-en">(Admission No.)</p>
            <p class="info-value">{{ eventData.admissionNumber || '-' }}</p>
          </div>
          <div class="divider-vertical"></div>
          <div class="info-item">
            <p class="info-label">待ち時間</p>
            <p class="info-label-en">(Wait Time)</p>
            <p class="info-value">約{{ eventData.currentWaitTime }}分<span class="min-label">(min.)</span></p>
          </div>
        </div>
      </div>

      <!-- 更新ボタン -->
      <button class="update-button" @click="fetchData">
        ページを更新する
      </button>

      <!-- 注意事項 -->
      <div class="notice-section">
        <div class="notice-item">
          <span class="notice-bullet">★</span>
          <span class="notice-text">入場可能番号が整理券番号の番号または、整理券番号より大きくなった場合、ご入場いただけます。ロビーのスタッフにご提示ください。</span>
        </div>
        <div class="notice-item">
          <span class="notice-bullet">★</span>
          <span class="notice-text">待ち時間は来場者の平均体験時間をもとに計算されています。再計算時により、数分の変動がある場合があります。</span>
        </div>
        <div class="notice-item">
          <span class="notice-bullet">★</span>
          <span class="notice-text">アクセスが集中した場合、画面の表示に時間がかかることがございます。ご了承ください。</span>
        </div>
        <div class="notice-item">
          <span class="notice-bullet">★</span>
          <span class="notice-text">本システムの入場可能番号などは自動更新されませんので、ご自身にて定期的に更新をお願いいたします。</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { fetchWaitingInfo } from '../api/api.js'

export default {
  name: 'WaitingPage',
  props: {
    uuid: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      eventData: null,
      loading: true,
      error: null
    }
  },
  computed: {
    isNotFoundError() {
      return this.error && this.error.includes('見つかりません')
    },
    isServerError() {
      return this.error && this.error.includes('サーバーエラー')
    }
  },
  methods: {
    async fetchData() {
      this.loading = true
      this.error = null
      
      try {
        this.eventData = await fetchWaitingInfo(this.uuid)
      } catch (err) {
        this.error = err.message || 'データの取得に失敗しました'
      } finally {
        this.loading = false
      }
    }
  },
  mounted() {
    this.fetchData()
  },
  watch: {
    uuid() {
      this.fetchData()
    }
  }
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.page-container {
  min-height: 100vh;
  background: #f5f5f5;
}

/* ローディング */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  padding: 40px;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #333;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-container p {
  color: #666;
  font-size: 14px;
}

/* エラーページ */
.error-page {
  min-height: 100vh;
  background: #f5f5f5;
}

/* コンテンツ */
.content {
  padding: 0;
  max-width: 600px;
  margin: 0 auto;
}

/* 警告バナー */
.alert-banner {
  background: #d32f2f;
  color: white;
  padding: 16px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.alert-content {
  flex: 1;
}

.alert-title {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 8px;
}

.alert-text {
  font-size: 12px;
  line-height: 1.6;
  margin-bottom: 4px;
}

.alert-text-en {
  font-size: 11px;
  opacity: 0.9;
}

.reload-icon {
  background: white;
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.3s;
}

.reload-icon:hover {
  transform: rotate(180deg);
}

.reload-symbol {
  color: #d32f2f;
  font-size: 20px;
  font-weight: 700;
}

/* 入場可能バナー */
.success-banner {
  background: #4caf50;
  color: white;
  padding: 16px;
}

.success-content {
  text-align: center;
}

.success-title {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 6px;
}

.success-text {
  font-size: 13px;
  opacity: 0.95;
}

/* 情報バナー（入場済み、完了など） */
.info-banner {
  background: #2196f3;
  color: white;
  padding: 16px;
}

.info-content {
  text-align: center;
}

.info-title {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 6px;
}

.info-text {
  font-size: 13px;
  opacity: 0.95;
}

/* チケットカード */
.ticket-card {
  background: #2c2c2c;
  color: white;
  margin: 16px;
  border-radius: 8px;
  overflow: hidden;
}

.event-info {
  padding: 16px;
  border-bottom: 1px dashed #555;
}

.event-name {
  font-size: 12px;
  line-height: 1.6;
  color: #fff;
  text-align: center;
}

.ticket-number-section {
  padding: 24px 16px;
  text-align: center;
  border-bottom: 1px dashed #555;
}

.ticket-label {
  font-size: 13px;
  margin-bottom: 2px;
  color: #fff;
}

.ticket-label-en {
  font-size: 11px;
  color: #aaa;
  margin-bottom: 16px;
}

.ticket-number {
  font-size: 72px;
  font-weight: 700;
  color: #ffeb3b;
  line-height: 1;
  letter-spacing: 2px;
}

.ticket-number.error {
  color: #999;
}

.ticket-info-row {
  display: flex;
  padding: 20px 16px;
}

.info-item {
  flex: 1;
  text-align: center;
}

.info-label {
  font-size: 12px;
  color: #fff;
  margin-bottom: 2px;
}

.info-label-en {
  font-size: 10px;
  color: #aaa;
  margin-bottom: 12px;
}

.info-value {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
}

.min-label {
  font-size: 11px;
  font-weight: 400;
  color: #aaa;
  margin-left: 2px;
}

.divider-vertical {
  width: 1px;
  background: #555;
  margin: 0 16px;
}

/* 更新ボタン */
.update-button {
  margin: 20px 16px;
  width: calc(100% - 32px);
  background: white;
  border: 2px solid #333;
  color: #333;
  padding: 14px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.update-button:hover {
  background: #f5f5f5;
}

/* 注意事項 */
.notice-section {
  padding: 0 16px 24px;
}

.notice-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 12px;
  font-size: 12px;
  line-height: 1.7;
  color: #666;
}

.notice-bullet {
  color: #d32f2f;
  margin-right: 6px;
  flex-shrink: 0;
  font-size: 10px;
}

.notice-text {
  flex: 1;
}

/* レスポンシブ */
@media (max-width: 600px) {
  .ticket-number {
    font-size: 60px;
  }

  .info-value {
    font-size: 16px;
  }
}
</style>

