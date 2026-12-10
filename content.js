/* 網站內容集中於此。編輯後重新整理即可，不需要安裝套件。 */
window.TGSA = {
  updated: '2026-11-30',
  guides: [
    {
      id: 'arrival',
      icon: 'plane',
      category: '出發準備',
      title: '出發與抵達',
      summary: '機場選擇、抵達交通、住宿與入境文件準備。',
      intro:
        '訂票時請一併確認抵達時間、當晚住宿，以及機場到住處的交通安排。',
      sections: [
        {
          title: '航班、交通與住宿安排',
          items: [
            '比較飛抵 Charlottesville（CHO）、Washington Dulles（IAD）或 Richmond（RIC）的完整行程，連同轉機、行李與接駁一起評估。',
            '先確認落地當天能否領鑰匙；若無法入住，預訂短期住宿。',
            '接駁服務可能有學期與日期限制。出發前到 UVA 官方頁面確認當期方案，不要預設一定有接機。',
          ],
        },
        {
          title: '隨身文件與聯絡資料',
          items: [
            '依照 ISO 提供的清單，準備護照、簽證與適用的入學／身分文件，重要文件保留電子備份。',
            '保存住宿地址、房東聯絡方式與交通預訂資料，另外下載離線版本。',
            '事先安排抵達後可用的網路，並確認手機能否使用當地 SIM 或 eSIM。',
          ],
        },
        {
          title: '抵達後待辦事項',
          items: [
            '先確認入住與基本生活用品，再依 ISO 指示辦理 immigration check-in。',
            '到學校系統更新聯絡資料，確認系所與國際新生說明會安排。',
          ],
        },
      ],
      links: [
        ['UVA 行前與抵達資訊', 'https://issp.virginia.edu/plan-your-arrival'],
        ['國際新生官方入口', 'https://issp.virginia.edu/newly-admitted-students'],
        ['報到與新生說明會', 'https://issp.virginia.edu/check-and-orientation'],
      ],
    },
    {
      id: 'housing',
      icon: 'home',
      category: '安頓生活',
      title: '住宿與租屋',
      summary: '租屋地點、通勤條件、租約與入住檢查。',
      intro: '找房子時，除了月租，也要一起考慮到系館的通勤、生活採買，以及整個租期的總支出。',
      sections: [
        {
          title: '地點、通勤與生活機能',
          items: [
            '以實際上課或研究的系館為起點，查看步行、公車與開車的路線。',
            '確認附近是否容易買菜，晚上和週末是否有可行的交通方式。',
            '用 UVA Off-Grounds Housing 平台查詢房源與室友；刊登於平台不等於學校替房東或房屋背書。',
          ],
        },
        {
          title: '簽約前逐項確認',
          items: [
            '月租是否包含水、電、網路、垃圾、停車與家具？另外是否有申請費、押金或其他費用？',
            '租期、入住日、退租通知、轉租條件與提前解約規定，請取得書面說明。',
            '確認租的是整戶還是單一房間，以及室友未付款時的責任。',
            '先核實房東／管理公司的身分與房屋資訊，避免只憑照片或聊天紀錄就匯款。',
          ],
        },
        {
          title: '入住檢查與房況紀錄',
          items: [
            '拍照記錄房況、設備與既有損傷，依管理方流程提交。',
            '確認鑰匙、門禁、緊急維修電話及水電網路是否已開通。',
          ],
        },
      ],
      links: [
        ['UVA 校外租屋與室友平台', 'https://offgroundshousing.student.virginia.edu/'],
        ['UVA Housing & Residence Life', 'https://housing.virginia.edu/'],
      ],
    },
    {
      id: 'transport',
      icon: 'bus',
      category: '安頓生活',
      title: '交通與通勤',
      summary: '校車、公車、校園停車與通勤規劃。',
      intro:
        '規劃住處到系館的通勤路線，並確認平日、夜間與週末的公車班次。',
      sections: [
        {
          title: '步行與大眾運輸',
          items: [
            '校園交通先看 UVA Parking and Transportation，使用其即時公車資訊查看到站狀況。',
            '查清楚住處附近的站點、行車方向、末班時間與週末服務。',
            '第一次去系館時預留時間，實際走過站牌到教室或實驗室的路。',
          ],
        },
        {
          title: '開車與停車',
          items: [
            '在校園停車前，查閱適用的學生停車規定、許可證與可停區域。',
            '停車前請確認車位標示、時間限制，以及活動日與夜間的停車規則。',
            '駕照、車輛登記與保險需求請向 Virginia DMV 與相關單位確認，各州規定可能不同。',
          ],
        },
      ],
      links: [
        ['UVA 交通與即時公車入口', 'https://parking.virginia.edu/'],
        ['學生停車規定', 'https://parking.virginia.edu/student-parking'],
        ['Virginia DMV', 'https://www.dmv.virginia.gov/'],
      ],
    },
    {
      id: 'phone',
      icon: 'phone',
      category: '安頓生活',
      title: '手機與網路',
      summary: '抵達當天上網、SIM／eSIM 與長期電信方案。',
      intro:
        '短期上網和長期門號可以分開安排。先確保抵達當天能聯絡人、查路線，再比較長期的使用需求。',
      sections: [
        {
          title: '出發前先確認',
          items: [
            '確認手機沒有電信鎖，並支援預計使用的 SIM 或 eSIM。',
            '確認抵達後的資料連線、開通方式、有效期限與熱點分享限制。',
            '保留台灣門號接收重要驗證訊息的可行方式，並確認漫遊設定與費用。',
          ],
        },
        {
          title: '長期電信方案比較',
          items: [
            '比較住處、系館的訊號，月費、流量、降速條件、稅費與合約限制。',
            '多人方案先確認帳單負責人、付款方式，以及日後退出或攜碼的流程。',
            '學校網路與帳號設定從 UVA ITS 官方入口開始，不要將密碼提供給陌生人。',
          ],
        },
      ],
      links: [
        ['UVA ITS 資訊服務', 'https://its.virginia.edu/'],
        ['UVA 行前生活資訊', 'https://issp.virginia.edu/plan-your-arrival'],
      ],
    },
    {
      id: 'banking',
      icon: 'wallet',
      category: '安頓生活',
      title: '銀行與日常付款',
      summary: '開戶文件、帳戶費用、日常付款與跨國匯款。',
      intro: '開戶需求依銀行與身分而異，前往分行前請確認所需文件與預約方式。',
      sections: [
        {
          title: '開戶文件與帳戶費用',
          items: [
            '向銀行確認適用的身分文件、地址證明、學生證明與稅務資料需求。',
            '比較月費、免月費條件、最低餘額、提款與跨國匯款費用。',
            '如果尚未取得 SSN，直接詢問銀行是否可用其他資料辦理，不要假設每間分行規定相同。',
          ],
        },
        {
          title: '付款、帳單與交易安全',
          items: [
            '留意 debit card 與 credit card 的差別，確認帳單日與到期付款日。',
            '開啟交易通知、定期對帳；收到可疑來電或訊息時，從銀行官方管道查證。',
            '跨國匯款先比較匯率與總費用；學費付款方式請依 UVA 官方指示操作。',
          ],
        },
      ],
      links: [['UVA 行前資訊：銀行與付款入口', 'https://issp.virginia.edu/plan-your-arrival']],
    },
    {
      id: 'daily',
      icon: 'bag',
      category: '在地日常',
      title: '採買與生活',
      summary: '入住用品、日常採買、配送與周邊生活設施。',
      intro:
        '抵達前先準備寢具、盥洗用品與基本餐食，其他用品可依住處空間與實際需求添購。',
      sections: [
        {
          title: '入住基本用品',
          items: [
            '確認床墊尺寸與是否附家具，再準備床單、枕頭、棉被、毛巾與盥洗用品。',
            '備妥充電器、適用的轉接頭、飲水與簡單食物。購買電器前先確認電壓。',
            '如果沒有車，先確認店家是否可配送，以及包裹放置與領取方式。',
          ],
        },
        {
          title: '採買與周邊設施',
          items: [
            '在地圖上標出住處附近的超市、藥局、洗衣設施與公車站。',
            '採買時一起比較價格、交通與可攜帶的份量，避免一次買太多。',
            '二手交易先確認實物、尺寸、取貨方式與狀況；不公開自己的身分文件或付款驗證碼。',
          ],
        },
        {
          title: 'Charlottesville 周邊環境',
          items: [
            '可於白天前往校園、The Corner、Downtown 等區域，了解周邊環境與交通。',
            '想找同伴吃飯、買菜或探索附近，可以先從系所同學與認識的台灣同學建立聯繫。',
          ],
        },
      ],
      links: [['UVA 與 Charlottesville 介紹', 'https://www.virginia.edu/visit-uva/']],
    },
    {
      id: 'campus',
      icon: 'book',
      category: '在地日常',
      title: '校園與學業',
      summary: '學校帳號、選課、學生證與系所報到事項。',
      intro: '學校與系所可能分別通知報到要求，請彙整待辦事項與截止日期。',
      sections: [
        {
          title: '帳號啟用、選課與報到',
          items: [
            '依錄取與新生通知啟用學校帳號，設定驗證方式，確認可以收取學校郵件。',
            '按照系所指示確認選課、課程限制、指導老師與 orientation 的安排。',
            '學生證、系館門禁、實驗室或研究助理的報到流程，請向對應單位確認。',
          ],
        },
        {
          title: '相關業務聯絡單位',
          items: [
            '課程與學位問題先找系所 graduate coordinator 或學程辦公室。',
            '國際身分與報到問題找 ISO／ISSP；電腦帳號與網路問題找 ITS。',
            '將重要通知與截止日期記錄於行事曆，並定期查看學校郵件。',
          ],
        },
      ],
      links: [
        ['UVA ITS 資訊服務', 'https://its.virginia.edu/'],
        ['國際新生官方入口', 'https://issp.virginia.edu/newly-admitted-students'],
      ],
    },
    {
      id: 'health',
      icon: 'heart',
      category: '安頓生活',
      title: '健康與醫療',
      summary: '入學健康資料、保險要求與醫療服務資訊。',
      intro:
        '依學校要求提交健康資料與保險證明，並確認醫療服務的預約方式與服務時間。',
      sections: [
        {
          title: '出發前與開學前',
          items: [
            '從 Student Health and Wellness 查看入學健康資料、疫苗與保險驗證要求。',
            '如果考慮使用其他保險，先確認是否符合學校當學年的 comparable coverage 條件與審核流程。',
            '確認保險生效日能銜接自己的抵美日期；各項期限以學校當期公告為準。',
          ],
        },
        {
          title: '醫療預約與持續用藥',
          items: [
            '從 Student Health and Wellness 官方入口確認預約方式、可用服務與非上班時間的就醫資訊。',
            '需要持續用藥時，提前和原醫師討論安排，保存處方與英文藥名資料。',
            '如有心理健康或適應方面的需求，可向學校心理諮商等專業服務洽詢。',
          ],
        },
      ],
      links: [
        ['Student Health and Wellness', 'https://www.studenthealth.virginia.edu/'],
        [
          '國際學生保險要求',
          'https://www.studenthealth.virginia.edu/about/insurance/international-students',
        ],
      ],
    },
  ],
  stages: [
    {
      id: 'before',
      title: '出發前',
      subtitle: '確認文件、住宿、交通與健康要求',
      tasks: [
        ['docs', '依 ISO 指示備妥入境與入學文件', 'arrival'],
        ['stay', '確認住處、租約與領鑰匙安排', 'housing'],
        ['flight', '安排機場到住處的交通', 'arrival'],
        ['health', '查看入學健康與保險要求', 'health'],
      ],
    },
    {
      id: 'week',
      title: '抵達第一週',
      subtitle: '辦理報到、手機門號與銀行開戶',
      tasks: [
        ['checkin', '依 ISO 指示完成報到並更新聯絡資料', 'arrival'],
        ['mobile', '準備可用的手機門號與網路', 'phone'],
        ['bank', '確認開戶文件與日常付款方式', 'banking'],
        ['route', '走一次住處到系館的通勤路線', 'transport'],
      ],
    },
    {
      id: 'settle',
      title: '開學後',
      subtitle: '確認課業、採買與醫療安排',
      tasks: [
        ['class', '確認選課、系所報到與學生證安排', 'campus'],
        ['grocery', '確認日常採買地點與交通方式', 'daily'],
        ['care', '確認醫療預約與保險使用方式', 'health'],
        ['friends', '認識系所同學與在地台灣朋友', 'campus'],
      ],
    },
  ],
  faqs: [
    [
      '還沒到美國，可以先做哪些準備？',
      '先確認文件、住宿、機場接駁與抵達當天的網路，再看學校健康與報到要求。到「新生準備」頁面，即可依出發前、第一週、開學後逐步完成清單。',
    ],
    [
      '在 Charlottesville 一定要買車嗎？',
      '先看住處、系館、超市之間的路線，以及夜間和週末交通。是否需要車取決於你的生活安排；可以先用交通指南評估通勤，再做決定。',
    ],
    [
      '找房子時，除了租金還要注意什麼？',
      '把通勤、租期、水電網路、家具、停車、押金與轉租條件一起比較。簽約前取得書面說明，也確認房東與房源資訊。',
    ],
    [
      '要怎麼加入 TGSA 社群或參加活動？',
      '社群加入方式與活動資訊會在確認後公布於本站。目前可以先透過系所或認識的台灣同學建立聯繫；本站尚未開放活動報名。',
    ],
    [
      '指南有錯誤或想補充資訊，怎麼辦？',
      '可以使用下方「回報或補充資訊」連結，於 GitHub 開啟 issue，告訴我們頁面名稱、需更正的內容與參考來源。請勿填入個人證件、帳號或其他私密資料。',
    ],
  ],
};
