/* Edit content here. Keep unconfirmed plans empty; null is unknown, not zero.
   Quotes are verbatim excerpts checked against the PDF's rendered pages.
   Percentages are the source's reported values, not inferred respondent counts. */
window.ERC_DATA = {
  title: 'ERC 季度规划',
  subtitle: 'Reflect. Recognize. Plan Ahead.',
  feedback: {
    source: '26 NPI ERC 调查结果',
    period: '2026/09/25 — 2026/10/10',
    sourceFile: 'source/26-npi-erc-poll-results.pdf',
    score: 4.1,
    scale: 5,
    distribution: [
      { rating: 1, percent: 6 },
      { rating: 2, percent: 8 },
      { rating: 3, percent: 10 },
      { rating: 4, percent: 24 },
      { rating: 5, percent: 52 }
    ],
    participation: [
      { label: 'Rating', chinese: '综合评分', count: 16, total: 19, page: 3 },
      { label: 'Ideas & appreciation', chinese: '建议及想法', count: 17, total: 19, page: 4 },
      { label: 'Suggestions for improvement', chinese: '改进意见', count: 18, total: 19, page: 8 }
    ],
    positives: [
      { theme: '认可', chinese: '让付出被看见', summary: '认可记录了同事的闪光瞬间；视频与文字等方式受到肯定。', quote: '认可活动很有意义，让同事们的闪光瞬间被记录也被回顾。', page: 4 },
      { theme: '氛围', chinese: '忙碌中的情绪价值', summary: '认可与抽奖为紧张的 NPI 工作增添乐趣。', quote: '非常有趣味性，可以为紧张忙碌的氛围提供活跃的气息，可以为辛苦疲惫的团队提供情绪价值。', page: 4 },
      { theme: '体验', chinese: '更好的休息环境', summary: '酒店空间与专属休息区带来放松感；用餐体验仍有明显分歧。', quote: '体验很好！很周到！到酒店就餐很放松让心情和疲惫一扫而空', page: 6 },
      { theme: '参与', chinese: '参与和相互认可', summary: '活动带来参与动力，同事也肯定了相互认可的氛围。', quote: '让同事更有积极参与的动力', page: 4 },
      { theme: '感谢', chinese: '感谢团队的用心', summary: '同事感谢 ERC 团队的准备和投入。', quote: '感谢ERC同事的用心，真的辛苦了', page: 4 }
    ],
    improvements: [
      { theme: '餐食品质', chinese: '口味与品质', summary: '餐食不好吃、口味单一、选择少；有同事明确表示失望。', quote: '餐不好吃', page: 9 },
      { theme: '餐食分量', chinese: '分量与饱腹感', summary: '菜量不足、吃不饱，难以满足 NPI 期间的体力需求。', quote: '但是不好吃，吃不饱', page: 11 },
      { theme: '用餐体验', chinese: '出餐与用餐安排', summary: '出餐慢、晚班餐食变凉；步行到酒店也占用休息时间。', quote: '饭菜不佳，餐食出餐时间过久，晚班时菜已经烂掉。冥想室利用率不高。', page: 8 },
      { theme: '认可覆盖', chinese: '认可的可见度', summary: '认可渠道与展示范围有限；未参加早会的同事可能错过内容。', quote: '非常好，但是好像除了白板以外也没看到团队认可，建议多多一些渠道认可团队。', page: 4 },
      { theme: '参与与公平', chinese: '参与机会与公平性', summary: '活动规则告知不清、抽奖覆盖不足；有同事质疑公平性。', quote: '餐食比较单调，分量较少！少！少！抽奖活动，感觉比较没有公平性', page: 11 }
    ]
  },
  christmas: {
    budget: 9996,
    days: [
      { id: 'eve', title: '平安夜', date: '2026-12-24', people: 85,
        rows: [{ id: 'eve-drink', name: '杯装饮品', quantity: 85, price: null, total: null },
               { id: 'apple', name: '平安果', quantity: 85, price: null, total: null }] },
      { id: 'christmas', title: '圣诞节', date: '2026-12-25', people: 85,
        rows: [{ id: 'day-drink', name: '杯装饮品', quantity: 85, price: null, total: null },
               { id: 'dessert', name: '独立甜品', quantity: 85, price: null, total: null },
               { id: 'cake', name: '全店大蛋糕', quantity: 1, price: null, total: null }] }
    ],
    treat: 'dessert'
  },
  monthlyPlans: [
    {
      id: 'next-30-days', title: '12 月 · 其他安排',
      // Each category: [{ title: '', details: '', date: null, pic: null }]
      keyEvents: [], foodAndBeverage: [], recognition: [], teamEngagement: [],
      // Execution timeline: [{ date: null, item: '', details: '', pic: null }]
      executionTimeline: [], owners: []
    },
    {
      id: 'following-month', title: '下一个月',
      keyEvents: [], foodAndBeverage: [], recognition: [], teamEngagement: [],
      executionTimeline: [], owners: []
    }
  ]
};
