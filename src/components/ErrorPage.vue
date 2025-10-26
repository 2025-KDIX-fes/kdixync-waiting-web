<template>
  <div class="page-container">
    <!-- 警告バナー -->
    <div class="alert-banner">
      <div class="alert-content">
        <p class="alert-title">エラーが発生しました</p>
        <p class="alert-text">QRコードをスキャンして正しいURLからアクセスしてください。</p>
        <p class="alert-text-en">Please scan the QR code.</p>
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

      <!-- 注意事項 -->
      <div class="notice-section">
        <div class="notice-item">
          <span class="notice-bullet">★</span>
          <span class="notice-text">このページに直接アクセスすることはできません。スタッフから受け取ったQRコードをスキャンしてアクセスしてください。</span>
        </div>
        <div class="notice-item">
          <span class="notice-bullet">★</span>
          <span class="notice-text">受付で発行されたQRコードには待ち時間確認ページへのリンクが含まれています。そちらをスキャンしてアクセスしてください。</span>
        </div>
      </div>
    </div>
  </div>
</template>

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

.demo-button:hover {
  background: #f5f5f5;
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

