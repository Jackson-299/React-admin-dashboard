// src/data/dashboardData.ts
// One dummy-data source, used by StatusCards, StatisticsChart, TopDrivers,
// and OrdersTable. Swap this file for real API data later without
// touching the components — they only care about these shapes.

// ---------- 1. StatusCards ----------
export interface SummaryCard {
  id: string;
  label: string;
  value: string;
  bgColor: string; // pastel card background
  iconBg: string; // solid icon circle background
}

export const summaryCards: SummaryCard[] = [
  { id: "orders", label: "Total Orders", value: "1,204", bgColor: "#e8edff", iconBg: "#3b6cf0" },
  { id: "earnings", label: "Total Earnings", value: "$48,290", bgColor: "#ffe3ea", iconBg: "#f0466f" },
  { id: "profit", label: "Profit", value: "$12,860", bgColor: "#fff0dc", iconBg: "#f0a53b" },
];

// ---------- 2. StatisticsChart ----------
export interface MonthlyStat {
  month: string;
  averageGrade: number;
  exams: number;
}

export const monthlyStats: MonthlyStat[] = [
  { month: "Jan", averageGrade: 40, exams: 55 },
  { month: "Feb", averageGrade: 58, exams: 48 },
  { month: "Mar", averageGrade: 70, exams: 60 },
  { month: "Apr", averageGrade: 52, exams: 75 },
  { month: "May", averageGrade: 48, exams: 65 },
  { month: "Jun", averageGrade: 62, exams: 50 },
  { month: "Jul", averageGrade: 78, exams: 58 },
  { month: "Aug", averageGrade: 65, exams: 72 },
  { month: "Sep", averageGrade: 55, exams: 62 },
  { month: "Oct", averageGrade: 68, exams: 45 },
  { month: "Nov", averageGrade: 60, exams: 68 },
  { month: "Dec", averageGrade: 74, exams: 58 },
];

// ---------- 3. TopDrivers ----------
export interface Driver {
  id: string;
  name: string;
  phone: string;
  orders: number;
  income: string;
  initials: string;
  avatarColor: string;
}

export const topDrivers: Driver[] = [
  { id: "d1", name: "Maharrm Hasanli", phone: "+998 (99) 456-45-10", orders: 5, income: "$98", initials: "MH", avatarColor: "#3b6cf0" },
  { id: "d2", name: "Gina Garza", phone: "+998 (99) 150-10-15", orders: 5, income: "$15", initials: "GG", avatarColor: "#f0466f" },
  { id: "d3", name: "Mark Antony", phone: "+998 (99) 456-46-20", orders: 5, income: "$23", initials: "BR", avatarColor: "#3bbf6c" },
  { id: "d4", name: "Tammy Spencer", phone: "+998 (99) 785-10-02", orders: 5, income: "$98", initials: "TS", avatarColor: "#a463f2" },
  { id: "d5", name: "Joseph Brooks", phone: "+998 (99) 436-46-15", orders: 5, income: "$98", initials: "JB", avatarColor: "#f0a53b" },
  { id: "d6", name: "Juan Steward", phone: "+998 (99) 436-46-15", orders: 5, income: "$98", initials: "JS", avatarColor: "#2bb3b3" }
];

// ---------- 4. OrdersTable ----------
export interface OrderRecord {
  id: string;
  user: string;
  phone: string;
  initials: string;
  avatarColor: string;
  carComfort: "simple" | "ultra" | "convenient";
  orderedTime: string;
  startLocation: string;
  destination: string;
  income: string;
}

export const orders: OrderRecord[] = [
  {
    id: "o1",
    user: "Sierra Ferguson",
    phone: "+998 (99) 436-46-15",
    initials: "SF",
    avatarColor: "#3b6cf0",
    carComfort: "simple",
    orderedTime: "04.12.2021 20:30",
    startLocation: "Ho Beu Aran, Purket Street, Tashkent, O'zbekiston",
    destination: "4st Street, O'zbekiston",
    income: "50,000 000 sum",
  },
  {
    id: "o2",
    user: "Maharrm Hasanli",
    phone: "+998 (99) 436-46-15",
    initials: "SF",
    avatarColor: "#f0466f",
    carComfort: "ultra",
    orderedTime: "04.12.2021 20:24",
    startLocation: "21 Hamdulla Oripov ko'chasi, Tashkent, O'zbekiston",
    destination: "ov ko'chasi, O'zbekiston",
    income: "320,000 sum",
  },
  {
    id: "o3",
    user: "Gina Garza",
    phone: "+998 (99) 436-46-15",
    initials: "SF",
    avatarColor: "#3bbf6c",
    carComfort: "convenient",
    orderedTime: "04.12.2021 20:23",
    startLocation: "76 Bopruz o'pra, Tashkent, O'zbekiston",
    destination: "76 Bopruz o'pra, Tashkent, O'zbekiston",
    income: "1,180,000 sum",
  },
  {
    id: "o4",
    user: "Mark Antony",
    phone: "+998 (99) 436-46-15",
    initials: "SF",
    avatarColor: "#a463f2",
    carComfort: "convenient",
    orderedTime: "17.11.2021 12:16",
    startLocation: "13 kumarik ko'chasi, Tashkent 100093, O'zbekiston",
    destination: "13 kumarik ko'chasi, Tashkent 100093, O'zbekiston",
    income: "60,000,000 sum",
  },
  {
    id: "o5",
    user: "Tammy Spencer",
    phone: "+998 (99) 436-46-15",
    initials: "SF",
    avatarColor: "#f0a53b",
    carComfort: "simple",
    orderedTime: "04.12.2021 20:30",
    startLocation: "1 kayi Tabirik ko'chasi, Tashkent 100093, O'zbekiston",
    destination: "1 kayi Tabirik ko'chasi, Tashkent 100093, O'zbekiston",
    income: "50,000,000 sum",
  },
  {
  id: "o6",
  user: "Emma Watson",
  phone: "+998 (90) 555-12-34",
  initials: "EW",
  avatarColor: "#5c7cfa",
  carComfort: "ultra",
  orderedTime: "05.12.2021 09:15",
  startLocation: "45 Amir Temur Avenue, Tashkent, O'zbekiston",
  destination: "Chilonzor District, Tashkent, O'zbekiston",
  income: "780,000 sum",
},
{
  id: "o7",
  user: "Michael Carter",
  phone: "+998 (91) 667-45-89",
  initials: "MC",
  avatarColor: "#20c997",
  carComfort: "simple",
  orderedTime: "05.12.2021 10:42",
  startLocation: "12 Navoi Street, Samarkand, O'zbekiston",
  destination: "Registan Square, Samarkand, O'zbekiston",
  income: "1,250,000 sum",
},
{
  id: "o8",
  user: "Olivia Brown",
  phone: "+998 (93) 778-90-11",
  initials: "OB",
  avatarColor: "#ff922b",
  carComfort: "convenient",
  orderedTime: "05.12.2021 14:20",
  startLocation: "88 Bunyodkor Avenue, Tashkent, O'zbekiston",
  destination: "Yunusabad District, Tashkent, O'zbekiston",
  income: "560,000 sum",
},
{
  id: "o9",
  user: "Daniel Harris",
  phone: "+998 (94) 234-56-78",
  initials: "DH",
  avatarColor: "#e64980",
  carComfort: "ultra",
  orderedTime: "06.12.2021 08:55",
  startLocation: "22 Mustaqillik Street, Andijan, O'zbekiston",
  destination: "Central Market, Andijan, O'zbekiston",
  income: "2,100,000 sum",
},
{
  id: "10",
  user: "Sophia Miller",
  phone: "+998 (95) 876-54-32",
  initials: "SM",
  avatarColor: "#845ef7",
  carComfort: "simple",
  orderedTime: "06.12.2021 18:10",
  startLocation: "9 Beruniy Street, Bukhara, O'zbekiston",
  destination: "Old City, Bukhara, O'zbekiston",
  income: "950,000 sum",
},
];