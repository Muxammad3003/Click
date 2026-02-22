export let transactions = [
  {
    id: 1,
    name: "VISA",
    type: "Коммунальные услуги",
    sum: 120000,
    date: "2026-02-01",
    userId: 2
  },
  {
    id: 2,
    name: "MASTERCARD",
    type: "Автомобиль",
    sum: 450000,
    date: "2026-02-03",
    userId: 2
  },
  {
    id: 3,
    name: "HUMO",
    type: "Интернет",
    sum: 85000,
    date: "2026-02-05",
    userId: 2
  },
  {
    id: 4,
    name: "UZCARD",
    type: "Мобильная связь",
    sum: 50000,
    date: "2026-02-07",
    userId: 2
  },
  {
    id: 5,
    name: "PAYPAL",
    type: "Покупка",
    sum: 230000,
    date: "2026-02-10",
    userId: 2
  },
  {
    id: 6,
    name: "CLICK",
    type: "Подписка",
    sum: 99000,
    date: "2026-02-11",
    userId: 2
  },
  {
    id: 7,
    name: "APPLE PAY",
    type: "Такси",
    sum: 67000,
    date: "2026-02-15",
    userId: 2
  },
  {
    id: 8,
    name: "GOOGLE PAY",
    type: "Еда",
    sum: 150000,
    date: "2026-02-18",
    userId: 2
  }
];
localStorage.setItem("transactions", JSON.stringify(transactions))
