1. # 要安裝

Microsoft VS code  
Docker  
Git  
NodeJS (v18)

2. # 整體架構

採用三層架構 [https://blog.csdn.net/weixin\_42577742/article/details/131637139](https://blog.csdn.net/weixin_42577742/article/details/131637139)

分工：

1. 何澤宇 Database  
2. 林樂翹 API  
3. 李衍正 APP

1. User flow   
   1. 露宿者使用流程圖 Flow Diagram  
        
   2. 派飯者使用流程圖 Flow Diagram  
        
   3. 訂單狀態圖 State Diagram  
      

2. # Database Schema Design 數據庫設計

查看ER Diagram  
[https://drawsql.app/teams/test-6255/diagrams/mealtual](https://drawsql.app/teams/test-6255/diagrams/mealtual)

Entity

- 用戶 User  
  - 用以儲存所有用戶資料，包括了 1\. 捐贈者 及 2\. 露宿者 兩種用戶。  
- 身分 Role  
  - 用以儲存系統內用戶可選用的身分，暫時有   
    - 捐贈者：可捐贈食物  
    - 露宿者：可完成課程，並獲得捐贈食物  
- 用戶身分 UserRole  
  - 用以儲存每位用戶的身分，避免API出錯引致數據出錯  
- 訂單 Order  
  - 用以儲存每一個捐贈訂單，包括所有狀態的訂單  
    - matching:   
      捐贈者確認發出訂單。未成功配對露宿者，receiver\_id為NULL  
    - pending:  
      已成功配對露宿者，receiver\_id為露宿者的user\_id，等待露宿者前往捐贈者位置。  
    - completed:  
      系統收到露宿者確認已經收到餐點，確認完成訂單。更新捐贈者的積分DonationCredit。  
    - timeout:  
      因未知原因，系統長時間未收到露宿者確認，自動將訂單作廢。  
- 課程 Course  
  - 用以儲存每一個課程的數據。  
- 課程進度 CourseProgress  
  - 用以儲存露宿者用戶的課程進度。  
- 捐贈積分 DonationCredit （第二階段才做吧，並非核心功能）  
  - 用以儲存捐贈者用戶的捐贈積分。

3. # API Design API設計

API會按功能分成幾部分。設計會遵循Restful API 準則。

API是甚麼？Restful API又是甚麼？  
[https://medium.com/itsems-frontend/api-%E6%98%AF%E4%BB%80%E9%BA%BC-restful-api-%E5%8F%88%E6%98%AF%E4%BB%80%E9%BA%BC-a001a85ab638](https://medium.com/itsems-frontend/api-%E6%98%AF%E4%BB%80%E9%BA%BC-restful-api-%E5%8F%88%E6%98%AF%E4%BB%80%E9%BA%BC-a001a85ab638)

1. Auth API   
   1. register 註冊   
   2. login 登入   
   3. logout 登出   
2. Course API  
   1. list course 列出所有課程  
   2. get course 取得課程內容html頁面  
   3. complete course 彙報完成課程  
3. Order API
   1. upload image 上傳餐點圖片，傳回url連結可供加載圖片
   2. create order 建立訂單，需要結合GPS定位和圖片url連結
   3. claim order 露宿者認領訂單，系統自動配對最近的訂單
   4. check status 檢查訂單狀態
   5. upload position 露宿者手機會每隔1分鐘更新一次GPS定位
   6. complete order 露宿者按確認按鈕，完成訂單，更新捐贈者積分  
4. Credit API  
   1. get donation credit 取得用戶當前的捐贈積分  
5. Stat API  
   1. get course progress 取得用戶的課程進度報告

詳細描述在下頁

| endpoint path | query params | body params | header params | responses |
| :---- | :---- | :---- | :---- | :---- |
| POST /auth/register |  | { string: "username" string: "password" string: "role" } |   | 200 OK or  409 Conflict |
| POST /auth/login |  | { string: "username" string: "password" } |  | 200 OK { "auth\_header": xxx } or 400 Bad request |
| POST /auth/logout  |  |  | Authorization: xxx | 200 OK or 401 Unauthorized |
| GET /courses |  |  |  | 200 OK \[ { "id" "name"  "description" } \] |
| GET /course/:id |  |  |  | 200 OK { "id" "name" "description" "html\_text" } |
| POST /course/:id/complete |  |  | Authorization: xxx | 200 OK |
| POST /order/image | multipart/form-data | image file |  | 200 OK { "url": xxxx } |
| POST /order |  | { "description":xxx "address": xxx, "location": \[lng, lat\], "image\_url": xxx } | Authorization: xxx | 200 OK { "id": xxxx } or 400 Bad request |
| POST /order/claim |  | { "location": \[lng, lat\] } | Authorization: xxx | 200 OK { "order\_id" "donator\_id" "description" "address" "donator\_location" "image\_url" "open\_time" "status" } or 404 Not Found (no orders) or 409 Conflict (already has active order) |
| GET /order/:id |  |  | Authorization: xxx | 200 OK { "id" "donator\_id" "receiver\_id" "description" "status" "address" "donator\_location" "receiver\_location" "receiver\_last\_update" "open\_time" "url" } or 404 Not Found |
| POST /order/:id/receiver-location |  | { "location": \[lng, lat\] } | Authorization: xxx | 200 OK or 400 Bad request or 404 Not Found |
| POST /order/:id/complete |  |  | Authorization: xxx | 200 OK or 404 Not Found |

### 訂單配對流程說明 (Order Matching Flow)

**捐贈者流程 (Donator Flow):**
1. 捐贈者填寫餐點資料（拍照、簡介、地址、GPS定位）
2. 呼叫 `POST /order` 建立訂單，訂單狀態為 `matching`，receiver_id 為 NULL
3. 每10秒呼叫 `GET /order/:id` 檢查訂單狀態
4. 當訂單被露宿者認領後，狀態變為 `pending`，receiver_id 會被設置
5. 捐贈者可開始追蹤露宿者位置

**露宿者流程 (Receiver Flow):**
1. 露宿者點擊「立即開飯」按鈕
2. 每10秒呼叫 `POST /order/claim` 嘗試認領訂單（傳送當前GPS位置）
3. 系統自動配對距離最近的可用訂單（status='matching' 且 receiver_id IS NULL）
4. 配對成功後，訂單狀態變為 `pending`，返回訂單詳情
5. 露宿者開始每10秒更新位置 `POST /order/:id/receiver-location`
6. 到達後，露宿者確認完成訂單 `POST /order/:id/complete`

**配對邏輯 (Matching Logic):**
- 系統會尋找所有 status='matching' 且 receiver_id IS NULL 的訂單
- 計算露宿者當前位置與所有可用訂單的距離
- 自動配對最近的訂單
- 如果沒有可用訂單，返回 404 錯誤
- 如果露宿者已有進行中的訂單，返回 409 錯誤

4. # GUI Design 用戶介面設計     建議使用Figma

## 頁面清單

1. 登入頁面
介紹：應用程式的主頁。
佈局：
- 單選項目：
  - 接收者
  - 捐贈者
- 輸入欄位
  - 用戶名稱
  - 密碼
- 確認按鈕：(如果未註冊，會跳轉至頁面2。如果密碼錯誤，會顯示錯誤訊息。如果成功，則會跳轉至頁面3或頁面7)

2. 註冊頁面
介紹：用戶註冊頁面。
佈局：
- 單選項目：
  - 接收者
  - 捐贈者
  - 課程提供者
- 輸入欄位
  - 用戶名稱
  - 密碼
- 多選列表
  - 職業 (僅捐贈者可填)
- 確認按鈕：(進行註冊及登入程序，並跳轉至頁面3或頁面7)

3. (露宿者)立即預約頁面
介紹：中間有一個顯眼且十分大的按鍵(立即開飯)。
佈局：
- 文字：顯示打氣字句，如：今日會比昨天更好！
- 按鍵：立即開飯(呼叫後台配對endpoint，並跳轉至頁面4)
- 按鍵：繼續課程（跳轉至頁面12）

4. (露宿者)等候配對頁面
介紹：讓用戶知道現正匹配。
佈局：
- 文字：顯示：好快有得食。
- 後台邏輯：每十秒呼叫後台endpoint，檢查匹配是否完成，如果已經完成，則跳轉至頁面5.

5. (露宿者)訂單資訊頁面
介紹：展示訂單資料。
佈局：
- 照片：利用訂單中的image_url加載食物照片。
- 文字：捐贈者用戶名稱
- 文字：捐贈者職業
- 文字：捐贈者住址
- 文字：食物的簡介
- 按鈕：跳轉至Google Map,設置目的地為捐贈者所在地點。
- 後台邏輯：每10秒呼叫後台endpoint，上傳露宿者現時位置。
- 按鈕：訂單確認完成按鈕(按下則跳轉至頁面6)

6. (露宿者)訂單完成頁面
介紹：向露宿者收集意見。
佈局：
- 評分：食物質素
- 評分：捐贈者關懷度
- 評分：整體感受
- 按鈕：返回頁面3

7. (捐贈者)立即捐贈頁面
介紹：中間有一個顯眼且十分大的按鍵(立即捐飯)。
佈局：
- 文字：顯示打氣字句，如：你的每一個善舉都為社會增添溫暖！
- 按鍵：立即捐飯(呼叫後台post order endpoint，並跳轉至頁面)
- 按鍵：繼續課程（跳轉至頁面8）

8. (捐贈者)訂單資料頁面
介紹：填寫餐食資料。
佈局：
- 拍照按鈕：打開鏡頭拍照，並將照片上傳至API(order/image),保存照片URL。
- 輸入欄位：
  - 文字：食物簡介
  - 文字：地址
- 按鍵：確認（跳轉至頁面9）

9. (捐贈者)等候配對頁面
介紹：讓用戶知道現正匹配。
佈局：
- 文字：顯示：好快搵到有需要人士。
- 後台邏輯：每十秒呼叫後台endpoint，檢查匹配是否完成，如果已經完成，則跳轉至頁面10.

10. (捐贈者)露宿者位置頁面
介紹：讓捐贈者知道露宿者現時位置。
佈局：
- 文字：顯示：佢嚟緊架喇，多啲關懷，多啲體諒。
- 後台邏輯：每十秒呼叫後台endpoint，檢查訂單是否完成，如果已經完成，則跳轉至頁面11.

11. (捐贈者)訂單完成頁面
介紹：讓捐贈者看見自己賺取了多少積分，並對其善行表示感謝。
佈局：
- 文字：顯示：多謝你的善舉！
- 按鍵：返回頁面7。

12. (露宿者)課程搜尋頁面
介紹：清單列出所有提供的課程。
佈局：
- 搜尋欄：讓用戶輸入文字搜尋課程
- 清單：顯示各個課程名稱（點擊後跳轉至頁面13）

13. (露宿者)課程進度頁面
介紹：列出課程詳細資訊。
佈局：
- 文字：顯示課程名稱
- 文字：顯示課程簡介
- 文字：顯示課程完成狀態（已完成或未完成）
- 按鈕：開始課程（跳轉頁面14 ）

14. (露宿者)課程內容頁面
介紹：以webview渲染課程HTML
佈局：
- webview：顯示課程HTML
- 按鈕：完成課程（跳轉頁面3）
