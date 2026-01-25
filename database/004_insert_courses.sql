-- 插入實用課程給露宿者
-- Insert practical courses for homeless people

-- 課程 1: 保安員基本技能
INSERT INTO app.course (id, name, description, html_text) VALUES (
    gen_random_uuid(),
    '保安員基本技能',
    '學習成為一名合格保安員的基本知識和技能，包括禮貌用語、巡邏技巧和應對突發事件的方法。',
    '
    <div style="font-family: Arial, sans-serif; padding: 20px; line-height: 1.6;">
        <h1 style="color: #2c3e50;">保安員基本技能</h1>

        <h2 style="color: #3498db;">📋 課程簡介</h2>
        <p>保安員是一份穩定的工作，主要負責保護物業和人員安全。這個課程會教你基本技能。</p>

        <h2 style="color: #3498db;">🎯 工作職責</h2>
        <ul>
            <li><strong>巡邏檢查：</strong>定時巡視大廈各層，檢查門窗是否關好</li>
            <li><strong>訪客登記：</strong>禮貌地要求訪客登記姓名和來訪目的</li>
            <li><strong>監控系統：</strong>留意閉路電視畫面，發現異常立即報告</li>
            <li><strong>緊急應變：</strong>遇到火警或意外，保持冷靜並通知上司</li>
        </ul>

        <h2 style="color: #3498db;">💬 常用禮貌用語</h2>
        <div style="background-color: #ecf0f1; padding: 15px; border-radius: 5px; margin: 10px 0;">
            <p>✓ "您好，請問有什麼可以幫到您？"</p>
            <p>✓ "先生/小姐，請在此處登記。"</p>
            <p>✓ "不好意思，這裡不能進入。"</p>
            <p>✓ "多謝合作，祝您有美好的一天！"</p>
        </div>

        <h2 style="color: #3498db;">👔 儀容要求</h2>
        <ul>
            <li>穿著整齊制服，保持清潔</li>
            <li>頭髮整齊，男士需要剃鬚</li>
            <li>保持良好姿態，站立時挺直腰板</li>
            <li>面帶微笑，態度友善</li>
        </ul>

        <img src="https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?w=600" alt="保安員" style="width: 100%; max-width: 500px; border-radius: 10px; margin: 20px 0;">

        <h2 style="color: #3498db;">⚠️ 注意事項</h2>
        <div style="background-color: #fff3cd; padding: 15px; border-radius: 5px; border-left: 4px solid #ffc107;">
            <p>• 不要在當值時睡覺或玩手機</p>
            <p>• 遇到爭執不要動手，立即報警</p>
            <p>• 熟記緊急聯絡電話（如999、上司電話）</p>
        </div>

        <h2 style="color: #27ae60;">✅ 小結</h2>
        <p>保安員工作穩定，只要有責任心、守時和有禮貌，就能做得好！加油！</p>
    </div>
    '
);

-- 課程 2: 清潔員工作技巧
INSERT INTO app.course (id, name, description, html_text) VALUES (
    gen_random_uuid(),
    '清潔員工作技巧',
    '掌握專業清潔技巧，學習使用清潔工具和化學品的正確方法，提升工作效率和安全。',
    '
    <div style="font-family: Arial, sans-serif; padding: 20px; line-height: 1.6;">
        <h1 style="color: #2c3e50;">清潔員工作技巧</h1>

        <h2 style="color: #3498db;">🧹 課程簡介</h2>
        <p>清潔工作很多地方都需要，學會專業技巧能找到穩定工作。本課程教你基本清潔知識。</p>

        <h2 style="color: #3498db;">🛠️ 基本工具認識</h2>
        <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
            <tr style="background-color: #3498db; color: white;">
                <th style="padding: 10px; border: 1px solid #ddd;">工具</th>
                <th style="padding: 10px; border: 1px solid #ddd;">用途</th>
            </tr>
            <tr>
                <td style="padding: 10px; border: 1px solid #ddd;">拖把</td>
                <td style="padding: 10px; border: 1px solid #ddd;">清潔地板，保持乾淨</td>
            </tr>
            <tr style="background-color: #f2f2f2;">
                <td style="padding: 10px; border: 1px solid #ddd;">掃帚</td>
                <td style="padding: 10px; border: 1px solid #ddd;">掃走垃圾和塵埃</td>
            </tr>
            <tr>
                <td style="padding: 10px; border: 1px solid #ddd;">玻璃刮</td>
                <td style="padding: 10px; border: 1px solid #ddd;">清潔玻璃窗，不留水痕</td>
            </tr>
            <tr style="background-color: #f2f2f2;">
                <td style="padding: 10px; border: 1px solid #ddd;">抹布</td>
                <td style="padding: 10px; border: 1px solid #ddd;">抹枱面和傢俱</td>
            </tr>
        </table>

        <h2 style="color: #3498db;">📝 清潔步驟（由上至下）</h2>
        <ol style="background-color: #e8f5e9; padding: 20px; border-radius: 5px;">
            <li><strong>第一步：</strong>先清潔天花和燈具</li>
            <li><strong>第二步：</strong>抹窗戶和窗簾</li>
            <li><strong>第三步：</strong>清潔牆壁和門</li>
            <li><strong>第四步：</strong>抹傢俱和枱面</li>
            <li><strong>第五步：</strong>最後掃地和拖地</li>
        </ol>

        <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600" alt="清潔工作" style="width: 100%; max-width: 500px; border-radius: 10px; margin: 20px 0;">

        <h2 style="color: #3498db;">⚠️ 安全守則</h2>
        <div style="background-color: #ffebee; padding: 15px; border-radius: 5px; border-left: 4px solid #f44336;">
            <p><strong>重要！使用清潔劑時必須：</strong></p>
            <ul>
                <li>戴上手套保護雙手</li>
                <li>不要混合不同清潔劑（可能產生毒氣）</li>
                <li>保持空氣流通，打開窗戶</li>
                <li>清潔劑要放在安全地方，遠離食物</li>
            </ul>
        </div>

        <h2 style="color: #3498db;">💡 專業小貼士</h2>
        <ul>
            <li>清潔廁所時，要由乾淨的地方開始，最後才清潔馬桶</li>
            <li>拖地後放置"小心地滑"告示牌</li>
            <li>定期清洗工具，保持清潔衛生</li>
        </ul>

        <h2 style="color: #27ae60;">✅ 小結</h2>
        <p>清潔工作講求細心和責任感。做得好，很多僱主都願意長期聘用！</p>
    </div>
    '
);

-- 課程 3: 園藝保養入門
INSERT INTO app.course (id, name, description, html_text) VALUES (
    gen_random_uuid(),
    '園藝保養入門',
    '學習基本園藝知識，包括植物護理、剪草技巧和工具使用，為戶外工作做好準備。',
    '
    <div style="font-family: Arial, sans-serif; padding: 20px; line-height: 1.6;">
        <h1 style="color: #2c3e50;">園藝保養入門</h1>

        <h2 style="color: #3498db;">🌱 課程簡介</h2>
        <p>園藝工作讓你在戶外工作，接觸大自然。工作包括剪草、修剪樹木、澆水等。</p>

        <h2 style="color: #3498db;">🌿 基本工作內容</h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0;">
            <div style="background-color: #e8f5e9; padding: 15px; border-radius: 8px;">
                <h3 style="color: #27ae60;">剪草</h3>
                <p>使用剪草機修剪草地，保持整齊美觀</p>
            </div>
            <div style="background-color: #e3f2fd; padding: 15px; border-radius: 8px;">
                <h3 style="color: #2196f3;">澆水</h3>
                <p>定時為植物澆水，通常早上或傍晚進行</p>
            </div>
            <div style="background-color: #fff3e0; padding: 15px; border-radius: 8px;">
                <h3 style="color: #ff9800;">修剪</h3>
                <p>剪走枯葉和雜草，保持花園整潔</p>
            </div>
            <div style="background-color: #f3e5f5; padding: 15px; border-radius: 8px;">
                <h3 style="color: #9c27b0;">施肥</h3>
                <p>為植物施肥，幫助它們生長得更好</p>
            </div>
        </div>

        <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600" alt="園藝工作" style="width: 100%; max-width: 500px; border-radius: 10px; margin: 20px 0;">

        <h2 style="color: #3498db;">🔧 常用工具</h2>
        <ul>
            <li><strong>剪草機：</strong> 剪草的主要工具，使用前要檢查刀片</li>
            <li><strong>花剪：</strong> 修剪植物的枝葉</li>
            <li><strong>鏟子：</strong> 挖土和種植</li>
            <li><strong>水喉：</strong> 澆水用，要慳水不要浪費</li>
            <li><strong>垃圾袋：</strong> 收集剪下的草和樹葉</li>
        </ul>

        <h2 style="color: #3498db;">☀️ 工作時間建議</h2>
        <div style="background-color: #fff9c4; padding: 15px; border-radius: 5px;">
            <p><strong>最佳工作時間：</strong></p>
            <p>🌅 早上 6:00-10:00（天氣涼爽，適合剪草）</p>
            <p>🌆 傍晚 4:00-6:00（適合澆水）</p>
            <p><em>避免中午工作，太陽猛烈容易中暑！</em></p>
        </div>

        <h2 style="color: #3498db;">⚠️ 安全注意事項</h2>
        <div style="background-color: #ffcdd2; padding: 15px; border-radius: 5px; border-left: 4px solid #f44336;">
            <ul style="margin: 0;">
                <li>戴手套防止割傷</li>
                <li>穿長褲和運動鞋，不要穿拖鞋</li>
                <li>使用剪草機時要小心，遠離石頭</li>
                <li>天氣太熱要多喝水，休息一下</li>
                <li>被蜜蜂或昆蟲叮咬，立即告訴上司</li>
            </ul>
        </div>

        <h2 style="color: #27ae60;">✅ 小結</h2>
        <p>園藝工作健康又有意義，讓城市更美麗。只要不怕曬、肯做，就能做得好！</p>
    </div>
    '
);

-- 課程 4: 侍應服務基礎
INSERT INTO app.course (id, name, description, html_text) VALUES (
    gen_random_uuid(),
    '侍應服務基礎',
    '學習餐廳侍應的基本技巧，包括點餐、送餐、與客人溝通的禮儀和態度。',
    '
    <div style="font-family: Arial, sans-serif; padding: 20px; line-height: 1.6;">
        <h1 style="color: #2c3e50;">侍應服務基礎</h1>

        <h2 style="color: #3498db;">🍽️ 課程簡介</h2>
        <p>侍應是餐廳不可缺少的崗位。工作包括招呼客人、點餐、送餐和收拾枱面。態度友善最重要！</p>

        <h2 style="color: #3498db;">👔 基本職責</h2>
        <ol style="font-size: 16px; line-height: 2;">
            <li>帶客人到座位，遞上餐牌</li>
            <li>介紹餐廳推薦菜式</li>
            <li>記下客人點的食物和飲品</li>
            <li>將訂單交給廚房</li>
            <li>送餐到枱上，確保正確無誤</li>
            <li>定時巡視，詢問是否需要添加</li>
            <li>收拾碗碟，保持枱面清潔</li>
            <li>結賬時要有禮貌，多謝客人光臨</li>
        </ol>

        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600" alt="餐廳服務" style="width: 100%; max-width: 500px; border-radius: 10px; margin: 20px 0;">

        <h2 style="color: #3498db;">💬 實用用語</h2>
        <div style="background-color: #e1f5fe; padding: 20px; border-radius: 8px; margin: 15px 0;">
            <h3 style="color: #0277bd;">招呼客人：</h3>
            <p>✓ "歡迎光臨！請問幾位？"</p>
            <p>✓ "這邊請，請坐。"</p>

            <h3 style="color: #0277bd; margin-top: 15px;">點餐時：</h3>
            <p>✓ "請問想點些什麼？"</p>
            <p>✓ "今天推薦您試試這個菜，很受歡迎。"</p>
            <p>✓ "好的，一共是..."（重複訂單確認）</p>

            <h3 style="color: #0277bd; margin-top: 15px;">送餐時：</h3>
            <p>✓ "您的菜來了，請慢用！"</p>
            <p>✓ "如有需要，請隨時叫我。"</p>

            <h3 style="color: #0277bd; margin-top: 15px;">結賬時：</h3>
            <p>✓ "一共$XXX，多謝！"</p>
            <p>✓ "多謝光臨，歡迎再來！"</p>
        </div>

        <h2 style="color: #3498db;">😊 服務態度要訣</h2>
        <div style="display: flex; gap: 10px; flex-direction: column;">
            <div style="background-color: #c8e6c9; padding: 10px; border-radius: 5px;">
                ✅ <strong>微笑：</strong>時刻保持笑容，讓客人感到歡迎
            </div>
            <div style="background-color: #c8e6c9; padding: 10px; border-radius: 5px;">
                ✅ <strong>有禮：</strong>說話要有禮貌，多用"請"、"謝謝"
            </div>
            <div style="background-color: #c8e6c9; padding: 10px; border-radius: 5px;">
                ✅ <strong>細心：</strong>留意客人需要，主動提供協助
            </div>
            <div style="background-color: #c8e6c9; padding: 10px; border-radius: 5px;">
                ✅ <strong>效率：</strong>動作要快，但不要急躁
            </div>
            <div style="background-color: #c8e6c9; padding: 10px; border-radius: 5px;">
                ✅ <strong>耐心：</strong>遇到難應付的客人，保持冷靜和專業
            </div>
        </div>

        <h2 style="color: #3498db;">⚠️ 常見錯誤要避免</h2>
        <div style="background-color: #ffebee; padding: 15px; border-radius: 5px;">
            <p>❌ 送錯菜給客人</p>
            <p>❌ 忘記客人的訂單</p>
            <p>❌ 對客人態度不好</p>
            <p>❌ 工作時玩手機</p>
            <p>❌ 穿著不整潔</p>
        </div>

        <h2 style="color: #3498db;">💡 專業小貼士</h2>
        <ul>
            <li>記下常客的喜好，他們會很高興</li>
            <li>如果不懂回答客人問題，先問經理</li>
            <li>保持工作區域清潔整齊</li>
            <li>客人離開後，盡快收拾枱面以便下一位客人</li>
        </ul>

        <h2 style="color: #27ae60;">✅ 小結</h2>
        <p>侍應工作雖然辛苦，但能學到很多與人溝通的技巧。有禮貌、勤力，就能得到好評和小費！</p>
    </div>
    '
);

-- 課程 5: 求職面試技巧
INSERT INTO app.course (id, name, description, html_text) VALUES (
    gen_random_uuid(),
    '求職面試技巧',
    '掌握求職和面試的基本技巧，學習如何寫求職信、準備面試和給面試官留下好印象。',
    '
    <div style="font-family: Arial, sans-serif; padding: 20px; line-height: 1.6;">
        <h1 style="color: #2c3e50;">求職面試技巧</h1>

        <h2 style="color: #3498db;">💼 課程簡介</h2>
        <p>找工作最重要是準備充足。這個課程教你如何準備面試，增加成功機會！</p>

        <h2 style="color: #3498db;">📝 準備履歷表（CV）</h2>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 15px 0;">
            <h3>必須包括的資料：</h3>
            <ul>
                <li><strong>個人資料：</strong>姓名、電話號碼、電郵地址</li>
                <li><strong>工作經驗：</strong>做過什麼工作（如有）</li>
                <li><strong>技能：</strong>你懂什麼（例如：懂電腦、有駕駛執照）</li>
                <li><strong>語言能力：</strong>會說廣東話、普通話、英文等</li>
            </ul>
            <p style="background-color: #fff3cd; padding: 10px; border-radius: 5px; margin-top: 10px;">
                <strong>💡 小貼士：</strong>履歷表要簡短清晰，最多1-2頁。沒有工作經驗也可以，誠實最重要！
            </p>
        </div>

        <h2 style="color: #3498db;">👔 面試前準備</h2>
        <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
            <tr style="background-color: #673ab7; color: white;">
                <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">準備事項</th>
                <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">詳細說明</th>
            </tr>
            <tr>
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>衣著</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd;">穿整齊乾淨的衣服，不要穿拖鞋</td>
            </tr>
            <tr style="background-color: #f9f9f9;">
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>準時</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd;">提早10-15分鐘到達，遲到會給人壞印象</td>
            </tr>
            <tr>
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>資料</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd;">帶齊履歷表、身份證和相關證書</td>
            </tr>
            <tr style="background-color: #f9f9f9;">
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>了解公司</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd;">知道公司做什麼業務</td>
            </tr>
        </table>

        <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600" alt="面試" style="width: 100%; max-width: 500px; border-radius: 10px; margin: 20px 0;">

        <h2 style="color: #3498db;">💬 常見面試問題及回答技巧</h2>
        <div style="background-color: #e8eaf6; padding: 20px; border-radius: 8px; margin: 15px 0;">
            <div style="margin-bottom: 20px;">
                <h3 style="color: #3f51b5;">問題1："請介紹一下自己"</h3>
                <p><strong>✓ 好的回答：</strong></p>
                <p style="background-color: white; padding: 10px; border-radius: 5px;">
                    "我叫陳大明，今年30歲。我做過清潔和保安工作，做事認真負責。
                    我想找一份穩定的工作，好好學習新技能。"
                </p>
            </div>

            <div style="margin-bottom: 20px;">
                <h3 style="color: #3f51b5;">問題2："你為什麼想做這份工作？"</h3>
                <p><strong>✓ 好的回答：</strong></p>
                <p style="background-color: white; padding: 10px; border-radius: 5px;">
                    "我想找一份穩定的工作，而且我對這個工作有興趣。
                    我會努力學習，做好這份工作。"
                </p>
            </div>

            <div style="margin-bottom: 20px;">
                <h3 style="color: #3f51b5;">問題3："你有什麼優點？"</h3>
                <p><strong>✓ 好的回答：</strong></p>
                <p style="background-color: white; padding: 10px; border-radius: 5px;">
                    "我做事認真、守時、肯學習。雖然我經驗不多，
                    但我願意努力做好每一件事。"
                </p>
            </div>
        </div>

        <h2 style="color: #3498db;">✅ 面試時的DO & DON''T</h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0;">
            <div style="background-color: #c8e6c9; padding: 15px; border-radius: 8px;">
                <h3 style="color: #2e7d32;">✓ 要做的事</h3>
                <ul style="margin: 10px 0;">
                    <li>保持微笑</li>
                    <li>眼神接觸</li>
                    <li>坐姿端正</li>
                    <li>說話清楚</li>
                    <li>有禮貌</li>
                </ul>
            </div>
            <div style="background-color: #ffcdd2; padding: 15px; border-radius: 8px;">
                <h3 style="color: #c62828;">✗ 不要做的事</h3>
                <ul style="margin: 10px 0;">
                    <li>遲到</li>
                    <li>說謊</li>
                    <li>玩手機</li>
                    <li>沒精打采</li>
                    <li>批評以前的僱主</li>
                </ul>
            </div>
        </div>

        <h2 style="color: #3498db;">📞 面試後跟進</h2>
        <div style="background-color: #fff9c4; padding: 15px; border-radius: 5px; border-left: 4px solid #fbc02d;">
            <p>面試後3-5天如果沒有消息，可以打電話禮貌地問一下結果：</p>
            <p style="font-style: italic; margin-top: 10px;">
                "你好，我是XXX，上星期來面試XX職位。想問一下有沒有結果？謝謝！"
            </p>
        </div>

        <h2 style="color: #27ae60;">✅ 小結</h2>
        <p style="font-size: 18px; line-height: 1.8;">
            記住：<strong>準時、有禮、誠實、自信</strong>。
            即使這次不成功也不要灰心，繼續努力！每一次面試都是寶貴的經驗。加油！💪
        </p>

        <div style="background-color: #e1f5fe; padding: 20px; border-radius: 10px; margin-top: 20px; text-align: center;">
            <h3 style="color: #0277bd;">🌟 祝你求職成功！🌟</h3>
            <p>相信自己，你一定可以！</p>
        </div>
    </div>
    '
);

-- 完成插入課程
COMMIT;
