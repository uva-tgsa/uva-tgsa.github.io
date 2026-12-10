/* 網站內容集中於此。編輯後重新整理即可，不需要安裝套件。 */
window.TGSA = {
  updated: '2026-12-09',
  guides: [
    {
      id: 'arrival',
      icon: 'plane',
      category: '出發準備',
      title: '出發與抵達',
      summary: '機場選擇、抵達交通、住宿與入境文件準備。',
      intro: '先確認 I-20 上的開始日，再安排航班、抵達當晚住宿與機場到住處的交通。',
      sections: [
        {
          title: '抵美日期與轉機時間',
          items: [
            '以 F-1 身分首次入境的新生，最早可於 I-20 所列 Program Start Date 前 30 天抵美；不是一律以學校開學日往前算一個月。在學生返美請另查適用規定。',
            '國際線入境後再轉美國國內線，例如在 IAD 入境後轉 CHO，建議預留至少 3 小時。這是行程規劃建議，仍需考慮入境排隊、航班延誤及航空公司的轉機要求。',
            '通常須在美國第一個入境機場領取託運行李，通過海關後再交回航空公司託運，並重新安檢；已在境外預先通關等情況依航空公司與機場指示辦理。',
            '確認抵達當天能否領鑰匙及入住；若無法入住，先預訂短期住宿。',
          ],
        },
        {
          title: 'Charlottesville Albemarle Airport（CHO）',
          items: [
            'CHO 距離 Charlottesville 較近，可比較轉機至 CHO 與飛到 IAD／RIC 後搭車的總時間與費用。',
            '機場可使用計程車、Uber 或 Lyft。同學分享的叫車經驗約為 US$20–25，僅供初步估算；實際金額依目的地、時段、車型及需求變動，以叫車 App 報價為準。',
            '29 North CONNECT 是 Jaunt 的通勤路線，現行站表未列 CHO 機場站，不要將「29N」當成機場直達公車。MicroCAT 可查詢 US-29 區域的預約接送，是否涵蓋上下車點及費用請於 App 確認。',
          ],
        },
        {
          title: 'Washington Dulles（IAD）與 Richmond（RIC）',
          items: [
            'IAD 到 UVA 開車約 2 小時以上，視路況而定；若安排朋友接送或租車，請把入境與領行李時間算進去。',
            'Virginia Breeze 提供 IAD／RIC 與 Charlottesville 之間的路線。請先查看搭乘方向、日期、上下車站與班次，確認航班抵達後來得及搭乘，再購票。',
            'UVA Student Council Airbus 會配合學期或假期，在特定日期提供 UVA 與 IAD／RIC 之間的交通；需查閱當期公告並預先購票，不是每日機場接駁。',
          ],
        },
        {
          title: '入境時隨身攜帶的文件',
          items: [
            '有效護照、有效 F-1 簽證、列印並簽名的 UVA I-20，以及 SEVIS I-901 費用收據影本。正本與必要紙本放在隨身行李，不要放入託運行李。',
            '護照、簽證及 I-20 另留影本與電子備份；錄取信與財力證明可一併備查。',
            '保存住宿地址、房東聯絡方式與交通預訂資料，並下載離線版本。出發前確認抵達當天可使用的手機網路。',
          ],
        },
        {
          title: '依報到或個人需求準備的資料',
          items: [
            '中英文畢業證書、各學歷成績單與托福成績單：先確認學校或系所是否要求最高學歷正本、其他學歷影本、正式成績單或英文版本，不要將這些一律視為入境必備文件。',
            '證件用大頭照可依後續申辦需求準備數張，尺寸以辦理單位要求為準。',
            '身分證、健保卡與台灣駕照影本可作個人備份；需要在美處理台灣線上業務者，可依需求準備自然人憑證。',
            '如預計開車，可依需求準備國際駕照與台灣駕照，並向 Virginia DMV 確認適用證件與規定。',
          ],
        },
        {
          title: '抵達後待辦事項',
          items: [
            '依 ISO 指示完成 immigration check-in，並確認入境紀錄 I-94 上的身分資料。',
            '到學校系統更新聯絡資料，確認系所與國際新生說明會安排。',
          ],
        },
      ],
      links: [
        ['UVA 首次入境日期與文件', 'https://issp.virginia.edu/entering-us-f-1-or-j-1-status'],
        ['UVA 機場到校交通', 'https://issp.virginia.edu/transportation-grounds'],
        ['CHO 機場交通', 'https://gocho.com/to-from/transportation/'],
        ['IAD 入境與海關流程', 'https://www.flydulles.com/Customs'],
        [
          'Virginia Breeze：IAD → Charlottesville',
          'https://virginiabreeze.drpt.virginia.gov/routes/dulles-airport/charlottesville/',
        ],
        [
          'Virginia Breeze：RIC → Charlottesville',
          'https://virginiabreeze.drpt.virginia.gov/routes/richmond-international-airport/charlottesville/',
        ],
        ['UVA Student Council Airbus', 'https://www.uvastudco.com/airbus'],
        ['MicroCAT 服務範圍', 'https://www.charlottesville.gov/1806/MicroCAT'],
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
          title: '校內住宿（On Grounds）',
          items: [
            'UVA Housing & Residence Life 的研究生住宿頁面目前列出 Copeley Hill Apartments、Faulkner Drive Rooms 與 The Range；申請資格、房型與空位依當期公告。',
            '校內研究生住宿有附家具與不附家具的選項，單身研究生共住的公寓通常已附家具；仍需確認實際房型、設備與入住日期。',
            '校內住宿名額有限，不保證分配到房間；可同時了解校外選項，但簽約前先確認取消條件，避免重複承擔租約。',
          ],
        },
        {
          title: '校外住宿（Off Grounds）與區域比較',
          items: [
            '可使用 UVA Off-Grounds Housing 平台查詢房源、轉租與室友。平台刊登不代表學校替房東、房屋或管理品質背書。',
            'Barracks Road／North Grounds：有超市與購物資源，鄰近 Darden 與 Law School；其他系所請依實際上課或研究地點比較通勤。',
            'The Corner／Rugby Road：靠近 Central Grounds 與餐飲商店。部分街道有較多夜生活，選屋時請確認夜間噪音與實際步行距離。',
            'Hospital／JPA／West Main：可依系館、UVA 醫院與火車站的位置比較。附近有餐飲選擇，價格請按實際菜單評估，不宜以整區概括。',
            'UTS 與 CAT 目前免車資，但班次、候車與延誤會影響通勤。簽約前確認平日、晚上及週末路線，並預留緩衝時間。',
          ],
        },
        {
          title: '可查詢的公寓與管理公司',
          items: [
            'Ivy Garden、Eagles Landing 與 MSC 的房源可作為查屋起點；MSC 是管理公司，旗下有多個社區，需分別比較位置、房型與費用。',
            'Graduate Centre 位於 Barracks Road／North Grounds 附近，官網目前標示僅接受全職學生；家具配置與租期請另向管理方確認。',
            'Grandmarc at The Corner、The Flats at West Village、Yugo Crestline 與 Lark on Main 提供附家具房源，可依位置、房型及公共設施比較。',
            'The Pavilion at North Grounds 有附家具選項，但數量有限且配置依房型而異；Eagles Landing 也有附家具選項，不宜只按公寓名稱判定是否附家具。',
            '以上是查屋例子，並非完整名單或住宿推薦；空位、租金、設備與管理情況請向各社區及現任住戶確認。',
          ],
        },
        {
          title: '家具、租期與短期需求',
          items: [
            '房源分為 furnished（附家具）與 unfurnished（未附家具）。簽約前確認床、床墊、書桌、沙發及照明等設備是否包含，是否另收家具費。',
            '附家具不代表可短租，許多學生公寓採一年左右的租約。短期學生應另問最短租期、轉租與提前解約條件。',
            '可透過 TGSA Facebook 社團及租屋、二手交易社群尋找室友或家具；取貨前確認尺寸、狀況、運送方式與付款安排。',
            '詢問維修回報方式、管理方回覆流程、公共設施使用與額外費用，並向現任住戶了解經驗。',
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
        ['UVA 研究生校內住宿選項', 'https://housing.virginia.edu/graduate-students'],
        ['UVA 研究生住宿 FAQ', 'https://housing.virginia.edu/grad-faq'],
        ['UVA 校外租屋與室友平台', 'https://offgroundshousing.student.virginia.edu/'],
        ['Ivy Garden', 'https://www.ivygarden.com/ivy-garden-charlottesville-va/'],
        ['Eagles Landing', 'https://www.renteagleslanding.com/floorplans'],
        ['MSC 房源', 'https://www.livewithmsc.com/'],
        ['Graduate Centre', 'https://www.graduatecentrecville.com/'],
        ['Grandmarc at The Corner', 'https://www.grandmarcuva.com/leasing/'],
        ['The Pavilion at North Grounds', 'https://www.pavilionatnorthgrounds.com/leasing/'],
        ['The Flats at West Village', 'https://flatsatwestvillage.com/faqs/'],
        [
          'Yugo Crestline',
          'https://yugo.com/en-us/global/united-states-of-america/charlottesville-va/crestline',
        ],
        ['Lark on Main', 'https://larkonmain.com/faqs/'],
        ['TGSA Facebook 社團', 'https://www.facebook.com/groups/112326065453314'],
      ],
    },
    {
      id: 'transport',
      icon: 'bus',
      category: '安頓生活',
      title: '交通與通勤',
      summary: '校車、公車、校園停車與通勤規劃。',
      intro: '規劃住處到系館的通勤路線，並確認平日、夜間與週末的公車班次。',
      sections: [
        {
          title: '免費公車：CAT 與 UTS',
          items: [
            'Charlottesville Area Transit（CAT）是市區公車，目前免車資，可使用 ETA SPOT／SPOT App 查詢班次與到站資訊。',
            'University Transit Service（UTS）是 UVA 校車，目前免車資，使用 TransLoc App 查看路線與即時車輛位置。',
            '班次可能因學期、假期、天候或活動調整，也可能延誤。上課通勤請預留候車與轉乘時間；重要行程另準備替代交通。',
            'Jaunt 的 29 North CONNECT 是 US-29 走廊通勤服務，可用 TransLoc 查看資訊；現行站表未列 CHO 機場站，機場接駁需另行安排。',
          ],
        },
        {
          title: '夜間與預約接送',
          items: [
            'UVA Ride（原 UTS OnDemand）提供校園周邊夜間預約接送，透過 TransLoc App 預約。使用固定上下車點，服務時段與可搭配的站點依官方公告。',
            'MicroCAT 是 US-29／Pantops 指定區域的預約共乘服務，請用 MicroCAT App 確認服務範圍、可用上下車點與費用，不代表可直接搭到所有 UVA 系館。',
            'Uber 與 Lyft 可作為叫車選項，費用依時間、路線與需求變動，預約前先看報價。',
          ],
        },
        {
          title: '自行車與共享車輛',
          items: [
            '自行車可作為短程通勤選項，先確認坡度、路線、自行車停放點及雨天替代交通。',
            'Veo 提供共享電動自行車與滑板車；使用 App 查看可用車輛、費率、服務範圍與停放規定，並遵守校園規則。',
            'Charlottesville Community Bikes 提供整修後的二手自行車，庫存、尺寸與價格以店家當期資訊為準。',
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
        ['CAT 路線、時刻與 SPOT', 'https://www.charlottesville.gov/481/CAT-Schedules-Maps'],
        ['CAT 車資資訊', 'https://www.charlottesville.gov/539/Fare-Options'],
        ['UTS 路線與 TransLoc', 'https://parking.virginia.edu/transitroutes'],
        ['UVA Ride 夜間接送', 'https://parking.virginia.edu/uvaride'],
        [
          '29 North CONNECT 路線',
          'https://ridejaunt.org/connect/29-north-connect-service-schedule/',
        ],
        ['MicroCAT', 'https://www.charlottesville.gov/1806/MicroCAT'],
        ['UVA 自行車與共享車輛規定', 'https://parking.virginia.edu/micromobility'],
        ['Veo', 'https://www.veoride.com/zh/'],
        ['Community Bikes 二手自行車', 'https://www.charlottesvillecommunitybikes.org/adult-bikes'],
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
          title: '電信業者與 eSIM 選項',
          items: [
            '可比較 Verizon、AT&T、T-Mobile 與 Mint Mobile 的方案，依住處與系館訊號、月費、流量及合約條件選擇。',
            'Mint Mobile 支援相容且解鎖手機的 eSIM。可以出發前先選購，但不要預設在台灣就能完成啟用；官方條款要求先在美國本土網路啟用，並有購買後的啟用期限。',
            'Xfinity Mobile 需符合 Xfinity Internet 客戶等資格條件，申辦前先確認住處網路服務與帳戶資格。',
            '抵達當天若尚未完成美國門號啟用，可事先安排短期上網方案或漫遊，確保能聯絡接送、房東及查詢路線。',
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
        ['Verizon 方案', 'https://www.verizon.com/plans/unlimited/'],
        ['AT&T 方案', 'https://www.att.com/plans/wireless/'],
        ['T-Mobile 方案', 'https://www.t-mobile.com/cell-phone-plans'],
        ['Mint Mobile eSIM', 'https://www.mintmobile.com/esim/'],
        ['Mint Mobile 啟用與方案條款', 'https://www.mintmobile.com/plan-terms-and-conditions/'],
        [
          'Xfinity Mobile 申辦資格',
          'https://www.xfinity.com/support/articles/xfinity-mobile-eligibility',
        ],
        ['UVA ITS 資訊服務', 'https://its.virginia.edu/'],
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
          title: '帳戶與卡片類型',
          items: [
            'Checking account 是日常收付款帳戶，常用於收薪資、繳房租與刷卡付款。',
            'Debit card 是金融卡，消費金額直接扣除連結帳戶的餘額，與信用卡不同。',
            'Savings account 是儲蓄帳戶，通常計息；請比較利率、月費與提款或轉帳條件。',
            'Credit card 須另行申請及審核，可在開戶預約時一併詢問，並不代表一定核准。',
          ],
        },
        {
          title: 'Bank of America 開戶準備',
          items: [
            'Bank of America（BoA）可接受沒有 SSN 的申請人辦理存款帳戶，但仍需符合身分、住址與適用的稅務資料要求；請先向分行確認文件清單。',
            '準備有效護照、銀行接受的第二證件，以及台灣與美國住址資料；I-20 與在學資料也可備妥，供銀行要求時提供。只有護照與 I-20 不一定足夠。',
            '建議先到銀行官網預約，確認所需證件、地址資料及開戶金額；若也想申請信用卡，可於預約時詢問能否一起辦理。',
            '其他銀行的文件與 SSN 要求可能不同，請分別查詢，不要直接套用 BoA 的規定。',
          ],
        },
        {
          title: '月費與免月費條件',
          items: [
            '免月費規則依帳戶產品而異，並非所有 checking 或 savings 都適用同一門檻。',
            '以 BoA Advantage Plus Banking 為例，整個帳單週期維持最低每日餘額至少 US$1,500，是其中一種免月費方式；另有合格 direct deposit 等條件。',
            'BoA Advantage Savings 的其中一種免月費方式是維持最低每日餘額至少 US$500；新戶、年齡或其他帳戶關係也可能符合豁免條件。',
            '開戶前查看最新官方費用表，確認適用的月費、豁免條件、提款及跨國匯款費用，不只看帳戶當天餘額。',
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
      links: [
        [
          'BoA 國際學生開戶文件與預約',
          'https://info.bankofamerica.com/en/international/student-bank-account',
        ],
        [
          'BoA 無 SSN 申請與文件說明',
          'https://info.bankofamerica.com/en/international/professional-bank-account',
        ],
        [
          'BoA 官方存款帳戶費用表',
          'https://www.bankofamerica.com/salesservices/deposits/resources/personal-schedule-fees/?articleID=9',
        ],
        [
          'BoA Advantage Savings',
          'https://www.bankofamerica.com/deposits/savings/savings-accounts/',
        ],
        ['BoA 信用卡申請 FAQ', 'https://www.bankofamerica.com/credit-cards/credit-card-apply-faq/'],
      ],
    },
    {
      id: 'daily',
      icon: 'bag',
      category: '在地日常',
      title: '採買與生活',
      summary: '入住用品、日常採買、配送與周邊生活設施。',
      intro: '抵達前先準備寢具、盥洗用品與基本餐食，其他用品可依住處空間與實際需求添購。',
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
            '可透過 TGSA Facebook 社團及二手交易社群尋找家具，先確認實物、尺寸與搬運安排。',
          ],
        },
        {
          title: 'Charlottesville 周邊環境',
          items: [
            '可於白天前往校園、The Corner、Downtown 等區域，了解周邊環境與交通。',
            '想找同伴吃飯、買菜或探索附近，可以先從系所同學與認識的台灣同學建立聯繫。',
          ],
        },
        {
          title: 'West Main 周邊餐飲',
          items: [
            '醫院與火車站周邊的 West Main Street 有 Q Noodles、Asian Express、DOMA Korean Kitchen 等餐廳，可作為查找餐飲的起點。',
            '價格、菜單與營業時間以店家當期資訊為準；租屋時也可一起比較走路、搭車及日常買菜是否方便。',
          ],
        },
      ],
      links: [
        ['UVA 與 Charlottesville 介紹', 'https://www.virginia.edu/visit-uva/'],
        ['Q Noodles', 'https://qnoodlesva.fronteats.com/'],
        ['DOMA Korean Kitchen', 'https://domakoreankitchen.com/'],
        ['TGSA Facebook 社團', 'https://www.facebook.com/groups/112326065453314'],
      ],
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
      intro: '依學校要求提交健康資料與保險證明，並確認醫療服務的預約方式與服務時間。',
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
      'TGSA Facebook 社團連結位於「關於我們」頁面，可前往申請加入並查看社團資訊。',
    ],
  ],
};
