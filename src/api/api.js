// API設定
// 開発環境ではViteのプロキシを使用、本番環境では直接APIにアクセス
const API_BASE_URL = import.meta.env.DEV 
  ? '/api/v1/public'  // Viteプロキシ経由
  : 'https://prod.kdixync-api.kdixfes.com/api/v1/public'

/**
 * 現在の呼び出し番号を取得
 * @returns {Promise<number>} 現在の呼び出し番号
 */
export const getCurrentCalling = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/wait-status`)
    const data = await response.json()
    
    if (!data.success) {
      throw new Error(data.error?.message || 'Failed to fetch current calling number')
    }
    
    return data.data.current_calling
  } catch (error) {
    console.error('Error fetching current calling number:', error)
    throw error
  }
}

/**
 * グループの待ち情報を取得
 * @param {string} groupId - グループID (UUID)
 * @returns {Promise<Object>} グループの待ち情報
 */
export const getWaitStatus = async (groupId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/wait-status/${groupId}`)
    const data = await response.json()
    
    if (!response.ok) {
      // HTTPエラーの場合
      if (response.status === 404) {
        throw new Error('グループが見つかりませんでした。URLをご確認ください。')
      } else if (response.status >= 500) {
        throw new Error('サーバーエラーが発生しました。時間をおいて再度お試しください。')
      }
      throw new Error(data.error?.message || 'データの取得に失敗しました')
    }
    
    if (!data.success) {
      throw new Error(data.error?.message || 'データの取得に失敗しました')
    }
    
    return data.data
  } catch (error) {
    console.error('Error fetching wait status:', error)
    throw error
  }
}

/**
 * APIレスポンスをUIデータ形式に変換
 * @param {Object} apiData - APIから取得したデータ
 * @returns {Object} UI用のデータ
 */
export const convertToUIData = (apiData) => {
  // ステータスに基づいて入場可能かどうかを判定
  const canEnter = apiData.status === 'called'
  
  // queue_positionが0の場合も次はあなた、という意味なので考慮
  const queuePosition = apiData.queue_position || 0
  
  return {
    eventName: apiData.group_name || 'KDIX.Fes 2025',
    ticketNumber: apiData.your_number,
    admissionNumber: apiData.current_calling,
    currentWaitTime: apiData.estimated_wait_minutes || 0,
    queuePosition: queuePosition,
    canEnter: canEnter,
    status: apiData.status,
    statusDisplay: apiData.status_display,
    lastUpdated: new Date().toISOString()
  }
}

/**
 * グループの待ち情報を取得してUI用に変換
 * @param {string} groupId - グループID (UUID)
 * @returns {Promise<Object>} UI用のデータ
 */
export const fetchWaitingInfo = async (groupId) => {
  const apiData = await getWaitStatus(groupId)
  return convertToUIData(apiData)
}

