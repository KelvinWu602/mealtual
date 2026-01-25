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
   3. check status 檢查訂單狀態  
   4. upload position 露宿者手機會每隔1分鐘更新一次GPS定位  
   5. complete order 露宿者按確認按鈕，完成訂單，更新捐贈者積分  
4. Credit API  
   1. get donation credit 取得用戶當前的捐贈積分  
5. Stat API  
   1. get course progress 取得用戶的課程進度報告

詳細描述在下頁

| endpoint path | query params | body params | header params | responses |
| :---- | :---- | :---- | :---- | :---- |
| POST /auth/register |  | { string: “username” string: “password” } |   | 200 OK or  409 Conflict |
| POST /auth/login |  | {"string: “username” string: “password”"} |  | 200 OK { “auth\_header”: xxx } or 400 Bad request |
| POST/auth/logout  |  |  | Authorization: xxx | 200 OK or 401 Unauthorized |
| GET /courses |  |  |  | 200 OK { “id” “name”  “description” } |
| GET /course/{id} |  |  |  | 200 OK { “id” “name” “description” “html\_text” } |
| POST /course/{id}/complete |  |  | Authorization: xxx | 200 OK |
| POST /order/image \*\*\* | This one is very special, see multipart upload |  |  | 200 OK"{ “url”: xxxx } |
| POST /order |  | { “description”:xxx “address”: xxx, “location”: \[123.4,22.5\], “image\_url”: xxx } | Authorization: xxx | 200 OK { “id”: xxxx"} or 400 Bad request |
| GET /order/{id} |  |  | Authorization: xxx | 200 OK { “id” “donator\_id” “receiver\_id”"“description” “status” “donator\_location” “receiver\_location” “receiver\_last\_update” “open\_time” “url” } or 404 Not Found |
| POST /order/{id}/receiver-location |  | { “location”: \[xxx,xx\] } | Authorization: xxx | 200 OK or 400 Bad request or 404 Not Found |
| POST /order/{id}/complete |  |  | Authorization: xxx | 200 OK or 404 Not Found |

4. # GUI Design 用戶介面設計     建議使用Figma
