import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
} from 'firebase/firestore';
import {
  Trophy,
  Calendar,
  Users,
  Shield,
  Plus,
  Check,
  X,
  MapPin,
  Clock,
  Award,
  Flame,
  Search,
  Shuffle,
  Lock,
  Unlock,
  Copy,
  CheckCircle2,
  UserPlus,
  Swords,
  Star,
  Edit3,
  Trash2,
  Sparkles,
  Megaphone,
  UserCheck,
  AlertCircle,
  Wallet,
  Phone,
  ExternalLink,
  ClipboardList,
  ShieldCheck,
  ShieldAlert,
  Shirt,
  FileSpreadsheet,
  SlidersHorizontal,
  Navigation,
  Building2,
  Compass,
} from 'lucide-react';

// ============================================================================
// 1. CẤU HÌNH FIREBASE ONLINE CỦA DỰ ÁN PITCH532-THUDUC
// ============================================================================
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAyAvLzgL5j7Ombl1B8yie3U4PUQRcgBhs',
  authDomain: 'pitch532-thuduc.firebaseapp.com',
  projectId: 'pitch532-thuduc',
  storageBucket: 'pitch532-thuduc.firebasestorage.app',
  messagingSenderId: '539108479823',
  appId: '1:539108479823:web:33a144eec9068fe8196b3a',
  measurementId: 'G-3PBSJXE1FJ',
};

let auth = null;
let db = null;
const appId = typeof __app_id !== 'undefined' ? __app_id : 'pitch532-thuduc';

try {
  const firebaseConfig =
    typeof __firebase_config !== 'undefined' && __firebase_config
      ? JSON.parse(__firebase_config)
      : DEFAULT_FIREBASE_CONFIG;
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} catch (err) {
  console.warn('Khởi chạy ở chế độ dữ liệu cục bộ:', err);
}

// ============================================================================
// 2. THƯ VIỆN SÂN BÓNG ĐÁ MINI 5 NGƯỜI (5V5) - ƯU TIÊN FULL THỦ ĐỨC & QUẬN 9
// ============================================================================
const HCMC_5V5_VENUES = [
  // --- KHU VỰC QUẬN 9 (TP. THỦ ĐỨC) ---
  {
    id: 'td_q9_499',
    name: 'Sân Bóng Đá 499 Lê Văn Việt',
    district: 'Thủ Đức - Quận 9',
    address: '499 Lê Văn Việt, P. Tăng Nhơn Phú A, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 450000,
    surface: 'Cụm 4 sân 5 cỏ nhân tạo, ngay ngã tư Thủ Đức - Lê Văn Việt',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+499+Le+Van+Viet+Quan+9',
  },
  {
    id: 'td_q9_tnpa',
    name: 'Sân Bóng Đá Tăng Nhơn Phú A (Đường 449)',
    district: 'Thủ Đức - Quận 9',
    address:
      'Đường 449 (Lê Văn Việt rẽ vào), P. Tăng Nhơn Phú A, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 420000,
    surface: 'Cụm 3 sân mini 5v5, cỏ mới êm, giá sinh viên cực mềm',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Tang+Nhon+Phu+A+Duong+449+Quan+9',
  },
  {
    id: 'td_q9_manthien',
    name: 'Cụm Sân Bóng Đá Man Thiện',
    district: 'Thủ Đức - Quận 9',
    address: 'Đường Man Thiện, P. Hiệp Phú, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 450000,
    surface: 'Cụm 5 sân 5 liền kề gần Học viện Bưu chính Viễn thông',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Man+Thien+Hiep+Phu+Quan+9',
  },
  {
    id: 'td_q9_gtvt',
    name: 'Sân Bóng Đá ĐH Giao Thông Vận Tải (Phân hiệu TP.HCM)',
    district: 'Thủ Đức - Quận 9',
    address: '450 Lê Văn Việt, P. Tăng Nhơn Phú A, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 440000,
    surface: 'Khuôn viên trường ĐH GTVT Q.9, 3 sân 5 rộng rãi thoáng mát',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Dai+Hoc+Giao+Thong+Van+Tai+450+Le+Van+Viet',
  },
  {
    id: 'td_q9_hoanggia',
    name: 'Sân Bóng Đá Hoàng Gia (Đình Phong Phú)',
    district: 'Thủ Đức - Quận 9',
    address:
      'Đường Đình Phong Phú, P. Tăng Nhơn Phú B, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 450000,
    surface: '4 sân 5 cỏ nhân tạo chuẩn, bãi giữ xe rộng rãi',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Hoang+Gia+Dinh+Phong+Phu+Quan+9',
  },
  {
    id: 'td_q9_plb',
    name: 'Cụm Sân Bóng Đá Phước Long B (Dương Đình Hội)',
    district: 'Thủ Đức - Quận 9',
    address: 'Đường Dương Đình Hội, P. Phước Long B, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 460000,
    surface: 'Cụm 4 sân 5v5 đông vui nhất khu Phước Long B',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Duong+Dinh+Hoi+Phuoc+Long+B+Quan+9',
  },
  {
    id: 'td_q9_namhoa',
    name: 'Sân Bóng Đá Nam Hòa (Phước Long A)',
    district: 'Thủ Đức - Quận 9',
    address: 'Đường Nam Hòa, P. Phước Long A, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 460000,
    surface: '3 sân 5 cỏ nhân tạo gần ngã tư RMK / Xa Lộ Hà Nội',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Nam+Hoa+Phuoc+Long+A+Quan+9',
  },
  {
    id: 'td_q9_tayhoa',
    name: 'Sân Bóng Đá Tây Hòa',
    district: 'Thủ Đức - Quận 9',
    address: 'Đường Tây Hòa, P. Phước Long A, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 450000,
    surface: 'Cụm sân mini 5 người mặt cỏ dày, đèn LED sáng rõ',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Tay+Hoa+Phuoc+Long+A+Quan+9',
  },
  {
    id: 'td_q9_doxuanhop',
    name: 'Cụm Sân Bóng Đá Đỗ Xuân Hợp (Phước Bình)',
    district: 'Thủ Đức - Quận 9',
    address: 'Đường Đỗ Xuân Hợp, P. Phước Bình, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 480000,
    surface: 'Cụm 6 sân 5 gần Cao đẳng Kinh tế Đối ngoại, dễ bắt kèo',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Do+Xuan+Hop+Phuoc+Binh+Quan+9',
  },
  {
    id: 'td_q9_longthanhmy',
    name: 'Sân Bóng Đá Long Thạnh Mỹ (Nguyễn Văn Tăng)',
    district: 'Thủ Đức - Quận 9',
    address:
      'Đường Nguyễn Văn Tăng, P. Long Thạnh Mỹ, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 450000,
    surface: '4 sân 5 cỏ nhân tạo ngay gần cổng Vinhomes Grand Park',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Nguyen+Van+Tang+Long+Thanh+My+Quan+9',
  },
  {
    id: 'td_q9_vinhomes',
    name: 'Cụm Sân Bóng Vinhomes Grand Park / Long Bình',
    district: 'Thủ Đức - Quận 9',
    address:
      'Đường Nguyễn Xiển, P. Long Bình / Long Thạnh Mỹ, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 520000,
    surface: 'Hệ thống sân 5 chuẩn khu đô thị, lưới cao, cỏ mới',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Vinhomes+Grand+Park+Nguyen+Xien+Quan+9',
  },
  {
    id: 'td_q9_laxuanoai',
    name: 'Sân Bóng Đá Lã Xuân Oai (Long Trường)',
    district: 'Thủ Đức - Quận 9',
    address: 'Đường Lã Xuân Oai, P. Long Trường, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 430000,
    surface: 'Cụm 4 sân 5 khu vực Long Trường - Khu Công Nghệ Cao',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+La+Xuan+Oai+Long+Truong+Quan+9',
  },
  {
    id: 'td_q9_phuhuu',
    name: 'Sân Bóng Đá Phú Hữu (Nguyễn Duy Trinh)',
    district: 'Thủ Đức - Quận 9',
    address: 'Đường Nguyễn Duy Trinh, P. Phú Hữu, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 450000,
    surface: '3 sân 5 cỏ nhân tạo gần vòng xoay Phú Hữu',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Phu+Huu+Nguyen+Duy+Trinh+Quan+9',
  },
  {
    id: 'td_q9_bungongthoan',
    name: 'Sân Bóng Đá Bưng Ông Thoàn (Khu CNC)',
    district: 'Thủ Đức - Quận 9',
    address: 'Đường Bưng Ông Thoàn, P. Phú Hữu, TP. Thủ Đức (Q.9), TP.HCM',
    priceRange: 460000,
    surface: '4 sân 5 chuyên phục vụ anh em Khu Công Nghệ Cao & Bách Khoa',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Bung+Ong+Thoan+Quan+9',
  },
  {
    id: 'td_q9_ktxb',
    name: 'Cụm Sân Bóng Đá KTX Khu B ĐHQG',
    district: 'Thủ Đức - Quận 9',
    address:
      'KTX Khu B ĐHQG TP.HCM, P. Linh Trung / Đông Hòa, TP. Thủ Đức, TP.HCM',
    priceRange: 400000,
    surface: 'Tổ hợp 8 sân 5 sôi động nhất Làng Đại Học Thủ Đức',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+KTX+Khu+B+DHQG+Thu+Duc',
  },
  {
    id: 'td_q9_spkt',
    name: 'Sân Bóng Đá ĐH Sư Phạm Kỹ Thuật TP.HCM',
    district: 'Thủ Đức - Quận 9',
    address:
      '01 Võ Văn Ngân, P. Linh Chiểu (Giáp ranh Q.9), TP. Thủ Đức, TP.HCM',
    priceRange: 480000,
    surface: 'Sân cỏ nhân tạo chuẩn trong khuôn viên ĐH SPKT',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Dai+Hoc+Su+Pham+Ky+Thuat+Thu+Duc',
  },

  // --- KHU VỰC THỦ ĐỨC - TRUNG TÂM (QUẬN THỦ ĐỨC CŨ) ---
  {
    id: 'td_tt_binhtrieu',
    name: 'Cụm Sân Bóng Đá Bình Triệu (Đường số 10)',
    district: 'Thủ Đức - Trung tâm',
    address: 'Đường số 10, P. Hiệp Bình Chánh, TP. Thủ Đức, TP.HCM',
    priceRange: 480000,
    surface: 'Cụm 6 sân 5 sát cầu Bình Triệu & Phạm Văn Đồng',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Binh+Trieu+Duong+So+10+Thu+Duc',
  },
  {
    id: 'td_tt_casau',
    name: 'Sân Bóng Đá Cá Sấu Hoa Cà',
    district: 'Thủ Đức - Trung tâm',
    address: 'Đường Kha Vạn Cân, P. Hiệp Bình Chánh, TP. Thủ Đức, TP.HCM',
    priceRange: 500000,
    surface: 'Cụm 4 sân 5 gần Gigamall Phạm Văn Đồng, mặt cỏ đẹp',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Ca+Sau+Hoa+Ca+Kha+Van+Can+Thu+Duc',
  },
  {
    id: 'td_tt_pvd',
    name: 'Cụm Sân Bóng Đá Hiệp Bình Chánh (Phạm Văn Đồng)',
    district: 'Thủ Đức - Trung tâm',
    address: 'Đường số 20, P. Hiệp Bình Chánh, TP. Thủ Đức, TP.HCM',
    priceRange: 480000,
    surface: '5 sân 5 cỏ nhân tạo thoáng mát ngay đại lộ Phạm Văn Đồng',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Duong+20+Hiep+Binh+Chanh+Thu+Duc',
  },
  {
    id: 'td_tt_linhdong',
    name: 'Sân Bóng Đá Linh Đông',
    district: 'Thủ Đức - Trung tâm',
    address: 'Đường Linh Đông, P. Linh Đông, TP. Thủ Đức, TP.HCM',
    priceRange: 460000,
    surface: 'Cụm 4 sân 5 khu vực Linh Đông - Tô Ngọc Vân',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Linh+Dong+Thu+Duc',
  },
  {
    id: 'td_tt_daotrinhnhat',
    name: 'Sân Bóng Đá Đào Trinh Nhất (Linh Tây)',
    district: 'Thủ Đức - Trung tâm',
    address: 'Đường Đào Trinh Nhất, P. Linh Tây, TP. Thủ Đức, TP.HCM',
    priceRange: 460000,
    surface: '3 sân 5 cỏ nhân tạo gần chợ Thủ Đức & Phạm Văn Đồng',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Dao+Trinh+Nhat+Linh+Tay+Thu+Duc',
  },
  {
    id: 'td_tt_hoangdieu2',
    name: 'Cụm Sân Bóng Đá Hoàng Diệu 2 (ĐH Ngân Hàng)',
    district: 'Thủ Đức - Trung tâm',
    address: 'Đường Hoàng Diệu 2, P. Linh Trung, TP. Thủ Đức, TP.HCM',
    priceRange: 460000,
    surface: 'Cụm 5 sân 5 sầm uất ngay khu ĐH Ngân Hàng',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Hoang+Dieu+2+Linh+Trung+Thu+Duc',
  },
  {
    id: 'td_tt_chuongduong',
    name: 'Sân Bóng Đá Chương Dương (Linh Chiểu)',
    district: 'Thủ Đức - Trung tâm',
    address: 'Đường Chương Dương, P. Linh Chiểu, TP. Thủ Đức, TP.HCM',
    priceRange: 480000,
    surface: '4 sân 5 trung tâm Thủ Đức, gần Vincom Võ Văn Ngân',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Chuong+Duong+Linh+Chieu+Thu+Duc',
  },
  {
    id: 'td_tt_tamha',
    name: 'Sân Bóng Đá Tam Hà (Tô Ngọc Vân)',
    district: 'Thủ Đức - Trung tâm',
    address: 'Đường Tô Ngọc Vân, P. Tam Phú, TP. Thủ Đức, TP.HCM',
    priceRange: 450000,
    surface: '4 sân 5 cỏ nhân tạo gần nhà thờ Tam Hà',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Tam+Ha+To+Ngoc+Van+Thu+Duc',
  },
  {
    id: 'td_tt_binhchieu',
    name: 'Sân Bóng Đá Bình Chiểu (Ngô Chí Quốc)',
    district: 'Thủ Đức - Trung tâm',
    address: 'Đường Ngô Chí Quốc, P. Bình Chiểu, TP. Thủ Đức, TP.HCM',
    priceRange: 420000,
    surface: '3 sân 5 gần KCX Linh Trung 2 & Chợ Đầu Mối',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Ngo+Chi+Quoc+Binh+Chieu+Thu+Duc',
  },
  {
    id: 'td_tt_linhtrung1',
    name: 'Sân Bóng Đá KCX Linh Trung 1',
    district: 'Thủ Đức - Trung tâm',
    address: 'Quốc lộ 1A, P. Linh Trung, TP. Thủ Đức, TP.HCM',
    priceRange: 440000,
    surface: 'Cụm 4 sân 5 đối diện KCX Linh Trung 1 & Suối Tiên',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+KCX+Linh+Trung+1+Thu+Duc',
  },
  {
    id: 'td_tt_nonglam',
    name: 'Sân Bóng Đá ĐH Nông Lâm TP.HCM',
    district: 'Thủ Đức - Trung tâm',
    address: 'Quốc lộ 1A, P. Linh Trung, TP. Thủ Đức, TP.HCM',
    priceRange: 430000,
    surface: 'Cụm sân mini 5v5 khuôn viên ĐH Nông Lâm cực thoáng',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Dai+Hoc+Nong+Lam+Thu+Duc',
  },
  {
    id: 'td_tt_truongtho',
    name: 'Sân Bóng Đá Trường Thọ (Đường số 2)',
    district: 'Thủ Đức - Trung tâm',
    address: 'Đường số 2, P. Trường Thọ, TP. Thủ Đức, TP.HCM',
    priceRange: 460000,
    surface: '3 sân 5 gần ngã tư Bình Thái & Ga Metro',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Duong+So+2+Truong+Tho+Thu+Duc',
  },

  // --- KHU VỰC QUẬN 2 CŨ (TP. THỦ ĐỨC) ---
  {
    id: 'td_q2_rachchiec',
    name: 'Cụm Sân Bóng Đá Rạch Chiếc',
    district: 'Thủ Đức - Quận 2',
    address: 'Xa Lộ Hà Nội / Mai Chí Thọ, P. An Phú, TP. Thủ Đức (Q.2), TP.HCM',
    priceRange: 550000,
    surface: 'Tổ hợp 8 sân 5 cỏ nhân tạo chuẩn thi đấu, bãi xe hơi rộng',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Rach+Chiec+An+Phu+Quan+2',
  },
  {
    id: 'td_q2_thaodien',
    name: 'Sân Bóng Đá Thảo Điền (Xuân Thủy / Quốc Hương)',
    district: 'Thủ Đức - Quận 2',
    address: 'Đường Xuân Thủy, P. Thảo Điền, TP. Thủ Đức (Q.2), TP.HCM',
    priceRange: 620000,
    surface: 'Sân 5 cao cấp khu Thảo Điền, dịch vụ chuyên nghiệp',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Thao+Dien+Xuan+Thuy+Quan+2',
  },
  {
    id: 'td_q2_binhtrung',
    name: 'Cụm Sân Bóng Đá Bình Trưng Tây',
    district: 'Thủ Đức - Quận 2',
    address:
      'Đường Nguyễn Duy Trinh, P. Bình Trưng Tây, TP. Thủ Đức (Q.2), TP.HCM',
    priceRange: 480000,
    surface: '4 sân 5 cỏ nhân tạo gần Nhà thiếu nhi Quận 2 cũ',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Binh+Trung+Tay+Nguyen+Duy+Trinh+Quan+2',
  },
  {
    id: 'td_q2_catlai',
    name: 'Sân Bóng Đá Cát Lái (Nguyễn Thị Định)',
    district: 'Thủ Đức - Quận 2',
    address: 'Đường Nguyễn Thị Định, P. Cát Lái, TP. Thủ Đức (Q.2), TP.HCM',
    priceRange: 450000,
    surface: '3 sân 5 khu vực Thạnh Mỹ Lợi - Cát Lái',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Cat+Lai+Nguyen+Thi+Dinh+Quan+2',
  },
  {
    id: 'td_q2_ankhanh',
    name: 'Sân Bóng Đá An Khánh (Lương Định Của)',
    district: 'Thủ Đức - Quận 2',
    address: 'Đường Lương Định Của, P. An Khánh, TP. Thủ Đức (Q.2), TP.HCM',
    priceRange: 550000,
    surface:
      '4 sân 5 vị trí trung tâm An Khánh, thuận tiện đi từ Q.1 & Bình Thạnh',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Luong+Dinh+Cua+An+Khanh+Quan+2',
  },
  {
    id: 'td_q2_sala',
    name: 'Sân Bóng Đá Sala / Thủ Thiêm',
    district: 'Thủ Đức - Quận 2',
    address: 'Đường Mai Chí Thọ, P. An Lợi Đông, TP. Thủ Đức (Q.2), TP.HCM',
    priceRange: 650000,
    surface: 'Mặt cỏ chuẩn FIFA ngay khu đô thị Sala Thủ Thiêm',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Khu+Do+Thi+Sala+Mai+Chi+Tho+Quan+2',
  },

  // --- CÁC QUẬN KHÁC TẠI TP.HCM (ĐẠI DIỆN TIÊU BIỂU) ---
  {
    id: 'v_d5_binhthanh',
    name: 'Cụm Sân Bóng D5 / Thanh Đa',
    district: 'Bình Thạnh',
    address: 'Đường D5, P. 25, Q. Bình Thạnh, TP.HCM',
    priceRange: 550000,
    surface: 'Cụm sân sôi động nhất khu Hàng Xanh - D5',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Duong+D5+Binh+Thanh+TPHCM',
  },
  {
    id: 'v_chuvanan',
    name: 'Sân Bóng Chu Văn An',
    district: 'Bình Thạnh',
    address: 'Đường số 1, P. 26, Q. Bình Thạnh, TP.HCM',
    priceRange: 520000,
    surface: '4 sân mini 5v5 cỏ nhân tạo gần bến xe Miền Đông cũ',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Chu+Van+An+Binh+Thanh',
  },
  {
    id: 'v_taodan',
    name: 'Sân Bóng Đá Tao Đàn',
    district: 'Quận 1',
    address: '1 Huyền Trân Công Chúa, P. Bến Thành, Quận 1, TP.HCM',
    priceRange: 650000,
    surface: 'Cỏ nhân tạo FIFA chuẩn, 4 sân 5 trung tâm Quận 1',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Tao+Dan+1+Huyen+Tran+Cong+Chua+Quan+1',
  },
  {
    id: 'v_hoalu',
    name: 'Sân Bóng Đá Hoa Lư',
    district: 'Quận 1',
    address: '2 Đinh Tiên Hoàng, P. Đa Kao, Quận 1, TP.HCM',
    priceRange: 700000,
    surface: 'Cỏ nhân tạo cao cấp trung tâm Quận 1',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Hoa+Lu+2+Dinh+Tien+Hoang+Quan+1',
  },
  {
    id: 'v_phumyhung',
    name: 'Sân Bóng Phú Mỹ Hưng (Nam Sài Gòn)',
    district: 'Quận 7',
    address: 'Đường Nguyễn Văn Linh, P. Tân Phong, Quận 7, TP.HCM',
    priceRange: 600000,
    surface: 'Cỏ nhân tạo chất lượng cao, bãi xe rộng',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Phu+My+Hung+Quan+7+TPHCM',
  },
  {
    id: 'v_kyhoa2',
    name: 'Sân Bóng Đá Kỳ Hòa 2',
    district: 'Quận 10',
    address: '796 Sư Vạn Hạnh, P. 12, Quận 10, TP.HCM',
    priceRange: 620000,
    surface: 'Cụm sân phủi huyền thoại Q10, đèn sáng chuẩn',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Ky+Hoa+2+796+Su+Van+Hanh+Quan+10',
  },
  {
    id: 'v_chaolua',
    name: 'Cụm Sân Bóng Chảo Lửa',
    district: 'Tân Bình',
    address: '30 Phan Thúc Duyện, P. 4, Q. Tân Bình, TP.HCM',
    priceRange: 650000,
    surface: 'Thánh địa bóng đá phủi Sài Gòn, nhiều sân 5 & 7',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Chao+Lua+30+Phan+Thuc+Duyen+Tan+Binh',
  },
  {
    id: 'v_giadinh',
    name: 'Cụm Sân Bóng Mini Gia Định',
    district: 'Phú Nhuận',
    address: 'Hoàng Minh Giám, P. 9, Q. Phú Nhuận, TP.HCM',
    priceRange: 580000,
    surface: 'Ngay công viên Gia Định, không khí cực mát',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Gia+Dinh+Hoang+Minh+Giam+Phu+Nhuan',
  },
  {
    id: 'v_quangtrung',
    name: 'Cụm Sân Bóng Quang Trung / Thống Nhất',
    district: 'Gò Vấp',
    address: '390 Quang Trung, P. 10, Q. Gò Vấp, TP.HCM',
    priceRange: 500000,
    surface: 'Nhiều sân 5 liền kề, dễ ghép kèo giao hữu',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Quang+Trung+Go+Vap+TPHCM',
  },
  {
    id: 'v_celadon',
    name: 'Khu Liên Hợp Thể Thao Celadon City',
    district: 'Tân Phú',
    address: '2 Đường D2, P. Sơn Kỳ, Q. Tân Phú, TP.HCM',
    priceRange: 620000,
    surface: 'Sân 5 chuẩn quốc tế, phòng tắm & locker hiện đại',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Celadon+Sports+Resort+Club+Tan+Phu',
  },
];

const HCMC_DISTRICTS = [
  'Tất cả',
  ...Array.from(new Set(HCMC_5V5_VENUES.map((v) => v.district))),
];

// ============================================================================
// 3. DỮ LIỆU MẪU THỰC TẾ HỘI BÓNG ĐÁ PHỦI SÂN 5 TP.HCM (SEED DATA)
// ============================================================================
const INITIAL_PLAYERS = [
  {
    id: 'p1',
    name: 'Nguyễn Hoàng Nam',
    nickname: 'Nam "Bến Thành"',
    number: 10,
    position: 'PIVO',
    foot: 'Phải',
    height: '1m74',
    phone: '0901.234.567',
    area: 'Tân Bình / Phú Nhuận',
    status: 'approved',
    matches: 32,
    wins: 21,
    goals: 28,
    assists: 16,
    rating: 8.6,
    attendanceScore: 99,
    mvp: 7,
    avatarBg: 'from-amber-500 to-yellow-600',
  },
  {
    id: 'p2',
    name: 'Trần Minh Tuấn',
    nickname: 'Tuấn "Nhạc Trưởng"',
    number: 8,
    position: 'ALA',
    foot: 'Phải',
    height: '1m71',
    phone: '0912.345.678',
    area: 'Quận 3 / Quận 10',
    status: 'approved',
    matches: 35,
    wins: 23,
    goals: 11,
    assists: 29,
    rating: 8.8,
    attendanceScore: 100,
    mvp: 8,
    avatarBg: 'from-emerald-500 to-teal-700',
  },
  {
    id: 'p3',
    name: 'Lê Đức Mạnh',
    nickname: 'Mạnh "Thép"',
    number: 4,
    position: 'FIXO',
    foot: 'Phải',
    height: '1m80',
    phone: '0988.777.666',
    area: 'Gò Vấp / Tân Bình',
    status: 'approved',
    matches: 30,
    wins: 19,
    goals: 4,
    assists: 6,
    rating: 8.4,
    attendanceScore: 97,
    mvp: 4,
    avatarBg: 'from-sky-500 to-blue-700',
  },
  {
    id: 'p4',
    name: 'Phạm Quốc Bảo',
    nickname: 'Bảo "Người Nhện"',
    number: 1,
    position: 'GK',
    foot: 'Trái',
    height: '1m79',
    phone: '0933.222.111',
    area: 'Bình Thạnh',
    status: 'approved',
    matches: 28,
    wins: 18,
    goals: 1,
    assists: 4,
    rating: 8.5,
    attendanceScore: 98,
    mvp: 6,
    avatarBg: 'from-purple-500 to-indigo-700',
  },
  {
    id: 'p5',
    name: 'Vũ Quang Huy',
    nickname: 'Huy "Tốc Độ"',
    number: 11,
    position: 'ALA',
    foot: 'Trái',
    height: '1m76',
    phone: '0977.888.999',
    area: 'Quận 1 / Quận 4',
    status: 'approved',
    matches: 24,
    wins: 15,
    goals: 21,
    assists: 10,
    rating: 8.2,
    attendanceScore: 94,
    mvp: 4,
    avatarBg: 'from-rose-500 to-red-700',
  },
  {
    id: 'p6',
    name: 'Đặng Văn Lâm',
    nickname: 'Lâm "Máy Quét"',
    number: 7,
    position: 'FIXO',
    foot: 'Phải',
    height: '1m73',
    phone: '0909.555.444',
    area: 'Tân Phú / Tân Bình',
    status: 'approved',
    matches: 27,
    wins: 17,
    goals: 7,
    assists: 13,
    rating: 8.3,
    attendanceScore: 96,
    mvp: 3,
    avatarBg: 'from-emerald-600 to-green-800',
  },
  {
    id: 'p7',
    name: 'Hoàng Gia Bách',
    nickname: 'Bách "Kèo Trái"',
    number: 6,
    position: 'ALA',
    foot: 'Hai chân',
    height: '1m72',
    phone: '0944.111.222',
    area: 'Phú Nhuận',
    status: 'approved',
    matches: 22,
    wins: 13,
    goals: 9,
    assists: 17,
    rating: 8.1,
    attendanceScore: 95,
    mvp: 3,
    avatarBg: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'p8',
    name: 'Bùi Tiến Dũng',
    nickname: 'Dũng "Găng Thép"',
    number: 12,
    position: 'GK',
    foot: 'Phải',
    height: '1m78',
    phone: '0966.333.888',
    area: 'Quận 7',
    status: 'approved',
    matches: 25,
    wins: 15,
    goals: 0,
    assists: 3,
    rating: 8.0,
    attendanceScore: 96,
    mvp: 2,
    avatarBg: 'from-slate-500 to-slate-700',
  },
  {
    id: 'p9',
    name: 'Ngô Thanh Tùng',
    nickname: 'Tùng "Sát Thủ"',
    number: 9,
    position: 'PIVO',
    foot: 'Trái',
    height: '1m81',
    phone: '0918.999.000',
    area: 'TP. Thủ Đức',
    status: 'approved',
    matches: 19,
    wins: 11,
    goals: 17,
    assists: 5,
    rating: 7.9,
    attendanceScore: 91,
    mvp: 2,
    avatarBg: 'from-orange-500 to-amber-700',
  },
  {
    id: 'p10',
    name: 'Đỗ Duy Mạnh',
    nickname: 'Mạnh "Biên Phải"',
    number: 2,
    position: 'ALA',
    foot: 'Phải',
    height: '1m75',
    phone: '0938.444.777',
    area: 'Quận 10',
    status: 'approved',
    matches: 16,
    wins: 9,
    goals: 5,
    assists: 7,
    rating: 7.8,
    attendanceScore: 93,
    mvp: 1,
    avatarBg: 'from-teal-500 to-emerald-700',
  },
  {
    id: 'p11',
    name: 'Trịnh Văn Quyết',
    nickname: 'Quyết "Tân Binh"',
    number: 19,
    position: 'PIVO',
    foot: 'Phải',
    height: '1m73',
    phone: '0981.123.987',
    area: 'Tân Bình',
    status: 'pending',
    matches: 0,
    wins: 0,
    goals: 0,
    assists: 0,
    rating: 7.5,
    attendanceScore: 100,
    mvp: 0,
    avatarBg: 'from-lime-500 to-green-700',
  },
];

const INITIAL_MATCHES = [
  {
    id: 'm1',
    title: 'Kèo Sân 5 Tối Thứ 4 - Chia Đôi Nội Bộ 499 Lê Văn Việt',
    matchMode: 'internal', // 'internal' | 'challenge' | 'tour3' | 'tour4'
    approvalStatus: 'approved', // 'approved' | 'pending'
    createdBy: 'Nguyễn Hoàng Nam',
    opponentName: '',
    opponentContact: '',
    feeSplitRatio: '50/50',
    date: '2026-12-02',
    time: '19:30',
    duration: 90,
    venue: 'Sân Bóng Đá 499 Lê Văn Việt - Sân 5 Số 2',
    district: 'Thủ Đức - Quận 9',
    address: '499 Lê Văn Việt, P. Tăng Nhơn Phú A, TP. Thủ Đức (Q.9), TP.HCM',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+499+Le+Van+Viet+Quan+9',
    format: '5v5',
    maxPlayers: 12,
    totalPitchFee: 450000,
    jerseyRule:
      'Đội A mặc Áo Trắng/Sáng • Đội B mặc Áo Đen/Tối (Có sẵn áo Bib)',
    status: 'upcoming',
    isPinned: true,
    isLocked: false,
    note: 'Kèo nội bộ 12 suất (5v5 + mỗi bên 1 dự bị thay người), có mặt trước 15p khởi động!',
    registeredIds: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'],
    guests: [
      {
        id: 'g_1',
        name: 'Khoa (Bạn Nam)',
        position: 'ALA',
        invitedBy: 'p1',
        paid: true,
      },
    ],
    teamA: ['p1', 'p3', 'p4', 'p5'],
    teamB: ['p2', 'p6', 'p7', 'p8'],
    teamC: [],
    teamD: [],
    paidPlayers: ['p1', 'p2', 'p3', 'p4', 'p5'],
    bankInfo:
      'MB Bank - 0901234567 - NGUYEN HOANG NAM (Nội dung: Ten + Tien san 5 T4)',
    scoreA: 0,
    scoreB: 0,
    mvpId: '',
  },
  {
    id: 'm2',
    title: 'Lập Team FC Thủ Đức Bắt Kèo Giao Hữu FC Hiệp Phú',
    matchMode: 'challenge',
    approvalStatus: 'approved',
    createdBy: 'Nguyễn Hoàng Nam',
    opponentName: 'FC Hiệp Phú Q.9',
    opponentContact: '0909.888.777 (A. Long Bầu Sô)',
    feeSplitRatio: '50/50',
    date: '2026-12-06',
    time: '19:00',
    duration: 90,
    venue: 'Cụm Sân Bóng Đá Man Thiện - Sân A',
    district: 'Thủ Đức - Quận 9',
    address: 'Đường Man Thiện, P. Hiệp Phú, TP. Thủ Đức (Q.9), TP.HCM',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Man+Thien+Hiep+Phu+Quan+9',
    format: '5v5',
    maxPlayers: 8,
    totalPitchFee: 450000,
    jerseyRule: 'Team mình mặc Áo Đỏ/Tối • Đội bạn mặc Áo Trắng',
    status: 'upcoming',
    isPinned: false,
    isLocked: false,
    note: 'Team hội mình đi bắt kèo giao hữu sân 5. Tuyển 7-8 anh em thay phiên nhau đá cho sung, tiền sân cưa đôi với đội bạn!',
    registeredIds: ['p1', 'p2', 'p4', 'p5', 'p6', 'p9'],
    guests: [],
    teamA: ['p1', 'p2', 'p4', 'p5', 'p6', 'p9'],
    teamB: [],
    teamC: [],
    teamD: [],
    paidPlayers: ['p1', 'p2'],
    bankInfo: 'MB Bank - 0901234567 - NGUYEN HOANG NAM',
    scoreA: 0,
    scoreB: 0,
    mvpId: '',
  },
  {
    id: 'm_tour3',
    title: 'Giải Mini Cuối Tuần - 3 Team Đá Xoay Tour (7 Phút / 2 Bàn Nghỉ)',
    matchMode: 'tour3',
    approvalStatus: 'approved',
    createdBy: 'Trần Minh Tuấn',
    opponentName: '',
    opponentContact: '',
    feeSplitRatio: '50/50',
    date: '2026-12-08',
    time: '18:30',
    duration: 120,
    venue: 'Cụm Sân Bóng Đá Đỗ Xuân Hợp (Phước Bình) - Sân 5 Số 1',
    district: 'Thủ Đức - Quận 9',
    address: 'Đường Đỗ Xuân Hợp, P. Phước Bình, TP. Thủ Đức (Q.9), TP.HCM',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Do+Xuan+Hop+Phuoc+Binh+Quan+9',
    format: '5v5',
    maxPlayers: 15,
    totalPitchFee: 600000,
    jerseyRule: 'Team A: Áo Trắng • Team B: Áo Đen • Team C: Áo Bib Cam/Xanh',
    status: 'upcoming',
    isPinned: false,
    isLocked: false,
    note: 'Chia 3 team 5 người đá xoay vòng liên tục 2 tiếng (2 bàn hoặc 7 phút đổi đội, đội thắng ở lại tối đa 2 trận).',
    registeredIds: [
      'p1',
      'p2',
      'p3',
      'p4',
      'p5',
      'p6',
      'p7',
      'p8',
      'p9',
      'p10',
    ],
    guests: [],
    teamA: ['p1', 'p4', 'p7', 'p10'],
    teamB: ['p2', 'p5', 'p8'],
    teamC: ['p3', 'p6', 'p9'],
    teamD: [],
    paidPlayers: ['p1', 'p2', 'p3'],
    bankInfo: 'MB Bank - 0901234567 - NGUYEN HOANG NAM',
    scoreA: 0,
    scoreB: 0,
    mvpId: '',
  },
  {
    id: 'm3',
    title: 'Đại Chiến Sân 5 Bình Triệu - Giao Hữu Cuối Tuần',
    matchMode: 'internal',
    approvalStatus: 'approved',
    createdBy: 'Nguyễn Hoàng Nam',
    opponentName: '',
    opponentContact: '',
    feeSplitRatio: '50/50',
    date: '2026-11-28',
    time: '20:00',
    duration: 90,
    venue: 'Cụm Sân Bóng Đá Bình Triệu - Sân 5A',
    district: 'Thủ Đức - Trung tâm',
    address: 'Đường số 10, P. Hiệp Bình Chánh, TP. Thủ Đức, TP.HCM',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Bong+Da+Binh+Trieu+Duong+So+10+Thu+Duc',
    format: '5v5',
    maxPlayers: 10,
    totalPitchFee: 480000,
    jerseyRule: 'Áo Trắng vs Áo Đen',
    status: 'completed',
    isPinned: false,
    isLocked: true,
    note: 'Trận 5v5 rượt đuổi tỷ số nghẹt thở đến phút cuối.',
    registeredIds: [
      'p1',
      'p2',
      'p3',
      'p4',
      'p5',
      'p6',
      'p7',
      'p8',
      'p9',
      'p10',
    ],
    guests: [],
    teamA: ['p1', 'p3', 'p4', 'p6', 'p7'],
    teamB: ['p2', 'p5', 'p8', 'p9', 'p10'],
    teamC: [],
    teamD: [],
    paidPlayers: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'p10'],
    bankInfo: 'MB Bank - 0901234567 - NGUYEN HOANG NAM',
    scoreA: 7,
    scoreB: 6,
    mvpId: 'p1',
  },
];

const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'a1',
    title: 'CHỐT KÈO SÂN 5 TỐI THỨ 4 (19H30 SÂN 499 LÊ VĂN VIỆT - Q.9)',
    content:
      'Hiện đã có 8/10 anh em báo danh. Còn đúng 2 suất đá chính sân 5 cuối cùng, ai rảnh bấm Đăng Ký Đá ngay để Bầu sô chia đội nhé!',
    author: 'Bầu Sô Nam',
    createdAt: 'Hôm nay, 18:30',
  },
];

// ============================================================================
// 4. HỆ THỐNG VỊ TRÍ CHUẨN SÂN 5 (FUTSAL / PHỦI 5V5) & XẾP HẠNG THỰC TẾ
// ============================================================================
const POSITIONS = {
  GK: {
    label: 'Thủ Môn',
    short: 'GK',
    color: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
  },
  FIXO: {
    label: 'Thòng / Hậu Vệ',
    short: 'FIXO',
    color: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
  },
  ALA: {
    label: 'Chạy Cánh',
    short: 'ALA',
    color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  },
  PIVO: {
    label: 'Tiền Đạo Cắm',
    short: 'PIVO',
    color: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
  },
};

// Tự động chuẩn hóa vị trí cũ (nếu có trong DB) sang chuẩn sân 5
const normalizePosition = (pos) => {
  if (pos === 'GK') return 'GK';
  if (pos === 'DEF' || pos === 'FIXO') return 'FIXO';
  if (pos === 'MID' || pos === 'ALA') return 'ALA';
  if (pos === 'FWD' || pos === 'PIVO') return 'PIVO';
  return 'ALA';
};

// Xếp hạng danh hiệu cầu thủ thực tế dựa trên số trận & phong độ
const getPlayerTier = (player) => {
  if (player.matches >= 30 && player.rating >= 8.5) {
    return {
      label: 'Huyền Thoại Sân Phủi',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-400/50',
      cardBorder: 'border-amber-400/60 shadow-amber-500/10',
      gradient: 'from-[#2A200D] via-[#131926] to-[#0A0E17]',
      accentText: 'text-amber-400',
    };
  }
  if (player.matches >= 20 && player.rating >= 8.2) {
    return {
      label: 'Đội Trưởng Mẫu Mực',
      badgeColor: 'bg-[#00FF87]/15 text-[#00FF87] border-[#00FF87]/40',
      cardBorder: 'border-[#00FF87]/45 shadow-[#00FF87]/10',
      gradient: 'from-[#0E261E] via-[#111827] to-[#0A0E17]',
      accentText: 'text-[#00FF87]',
    };
  }
  if (player.matches >= 10) {
    return {
      label: 'Trụ Cột Đội Bóng',
      badgeColor: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
      cardBorder: 'border-sky-500/35',
      gradient: 'from-[#112031] via-[#111827] to-[#0A0E17]',
      accentText: 'text-sky-400',
    };
  }
  return {
    label: 'Tân Binh Triển Vọng',
    badgeColor: 'bg-slate-700/40 text-slate-300 border-slate-600/50',
    cardBorder: 'border-slate-700/70',
    gradient: 'from-[#171C28] via-[#101522] to-[#0A0E17]',
    accentText: 'text-slate-200',
  };
};

const formatVND = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount || 0);
};

// ============================================================================
// 4. COMPONENT THẺ CẦU THỦ SÂN CỎ THỰC TẾ (REAL-LIFE PLAYER CARD)
// ============================================================================
const RealPlayerCard = ({
  player,
  onSelect,
  isAdmin = false,
  onEditPlayer,
}) => {
  const tier = getPlayerTier(player);
  const winRate =
    player.matches > 0 ? Math.round((player.wins / player.matches) * 100) : 0;

  return (
    <div
      onClick={() => onSelect && onSelect(player)}
      className={`relative rounded-2xl bg-gradient-to-b ${tier.gradient} border ${tier.cardBorder} p-4 shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden group`}
    >
      {/* Ánh sáng nền thể thao */}
      <div className="absolute -top-14 -right-14 w-36 h-36 bg-[#00FF87]/10 rounded-full blur-2xl group-hover:bg-[#00FF87]/20 transition" />

      {/* Top Row: Rating thực tế, Vị trí, Số áo */}
      <div className="flex justify-between items-start relative z-10">
        <div className="flex flex-col items-center">
          <span
            className={`text-3xl font-black tracking-tighter leading-none ${tier.accentText}`}
          >
            {Number(player.rating || 7.5).toFixed(1)}
          </span>
          <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400 mt-0.5">
            RATING
          </span>
          <span
            className={`mt-1.5 text-[11px] font-extrabold px-2 py-0.5 rounded border ${
              POSITIONS[normalizePosition(player.position)]?.color
            }`}
          >
            {normalizePosition(player.position)}
          </span>
          <span className="mt-1 text-xs font-black text-slate-300">
            #{player.number}
          </span>
        </div>

        {/* Ảnh khuôn mặt thật hoặc Huy hiệu trung tâm */}
        <div className="flex flex-col items-center">
          <div
            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${
              player.avatarBg || 'from-emerald-500 to-teal-700'
            } flex items-center justify-center text-white font-black text-2xl shadow-lg border border-white/15 relative overflow-hidden`}
          >
            {player.avatarUrl ? (
              <img
                src={player.avatarUrl}
                alt={player.name}
                className="w-full h-full object-cover"
              />
            ) : (
              player.name.split(' ').pop()?.charAt(0)
            )}
            {player.mvp > 0 && (
              <div
                title={`${player.mvp} lần đạt Cầu thủ xuất sắc nhất trận (MVP)`}
                className="absolute -bottom-1 -right-1 bg-amber-400 text-slate-950 text-[10px] font-black px-1.5 py-0.5 rounded-full flex items-center gap-0.5 shadow z-10"
              >
                <Star className="w-2.5 h-2.5 fill-slate-950" /> {player.mvp}
              </div>
            )}
          </div>
          <span
            className={`mt-2.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${tier.badgeColor}`}
          >
            {tier.label}
          </span>
        </div>

        {/* Nút chỉnh sửa cho Bầu sô */}
        {isAdmin ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEditPlayer && onEditPlayer(player);
            }}
            className="p-1.5 rounded-lg bg-slate-800/90 hover:bg-[#00FF87] hover:text-slate-950 text-slate-300 transition"
            title="Chỉnh sửa hồ sơ & chỉ số thực tế"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
        ) : (
          <div className="text-right">
            <span
              title="Điểm uy tín ra sân đúng giờ, không bùng kèo"
              className={`inline-flex items-center gap-0.5 text-[11px] font-black px-1.5 py-0.5 rounded ${
                player.attendanceScore >= 95
                  ? 'bg-[#00FF87]/15 text-[#00FF87]'
                  : player.attendanceScore >= 85
                  ? 'bg-amber-500/15 text-amber-300'
                  : 'bg-rose-500/20 text-rose-300'
              }`}
            >
              <ShieldCheck className="w-3 h-3" /> {player.attendanceScore}%
            </span>
          </div>
        )}
      </div>

      {/* Tên thật, Biệt danh & Khu vực đá */}
      <div className="mt-3 text-center border-b border-slate-800/80 pb-2.5 relative z-10">
        <h3 className="font-extrabold text-white text-base truncate group-hover:text-[#00FF87] transition">
          {player.name}
        </h3>
        <p className="text-xs text-slate-400 font-medium truncate">
          {player.nickname || 'Cầu thủ phủi'} • Chân {player.foot}{' '}
          {player.height ? `• ${player.height}` : ''}
        </p>
        {player.area && (
          <p className="text-[11px] text-slate-500 mt-0.5 truncate">
            📍 {player.area}
          </p>
        )}
      </div>

      {/* Thống kê thi đấu thực tế ngoài sân */}
      <div className="mt-3 grid grid-cols-4 gap-1 text-center relative z-10">
        <div className="bg-slate-950/60 rounded-lg py-1.5 px-1">
          <div className="text-sm font-black text-white">{player.matches}</div>
          <div className="text-[9px] uppercase text-slate-400 font-bold">
            Số Trận
          </div>
        </div>
        <div className="bg-slate-950/60 rounded-lg py-1.5 px-1">
          <div className="text-sm font-black text-[#00FF87]">
            {player.goals}
          </div>
          <div className="text-[9px] uppercase text-slate-400 font-bold">
            Bàn Thắng
          </div>
        </div>
        <div className="bg-slate-950/60 rounded-lg py-1.5 px-1">
          <div className="text-sm font-black text-sky-400">
            {player.assists}
          </div>
          <div className="text-[9px] uppercase text-slate-400 font-bold">
            Kiến Tạo
          </div>
        </div>
        <div className="bg-slate-950/60 rounded-lg py-1.5 px-1">
          <div className="text-sm font-black text-amber-400">{winRate}%</div>
          <div className="text-[9px] uppercase text-slate-400 font-bold">
            Tỷ Lệ Thắng
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 5. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Firebase & Data State
  const [user, setUser] = useState(null);
  const [players, setPlayers] = useState(INITIAL_PLAYERS);
  const [matches, setMatches] = useState(INITIAL_MATCHES);
  const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);
  const [isSeeded, setIsSeeded] = useState(false);

  // Navigation & Role Mode
  const [activeTab, setActiveTab] = useState('matches'); // matches | venues | leaderboard | players | admin
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPin, setAdminPin] = useState('5320');
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [selectedTeamChoice, setSelectedTeamChoice] = useState({}); // { [matchId]: 'random' | 'teamA' | 'teamB' | 'teamC' | 'teamD' }

  // Danh tính cầu thủ đang thao tác (giúp anh em chọn tên mình để báo danh 1 chạm)
  const [currentPlayerId, setCurrentPlayerId] = useState('p1');

  // Toast Notification
  const [toast, setToast] = useState(null);

  // Modals State
  const [selectedMatchId, setSelectedMatchId] = useState(null);
  const [showCreateMatchModal, setShowCreateMatchModal] = useState(false);
  const [showRegisterPlayerModal, setShowRegisterPlayerModal] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState(null);
  const [selectedPlayerDetail, setSelectedPlayerDetail] = useState(null);

  // Filters State
  const [matchFilter, setMatchFilter] = useState('all'); // all | upcoming | completed
  const [leaderboardFilter, setLeaderboardFilter] = useState('goals'); // goals | assists | matches | rating
  const [playerSearch, setPlayerSearch] = useState('');
  const [playerPosFilter, setPlayerPosFilter] = useState('ALL');
  const [venueDistrictFilter, setVenueDistrictFilter] = useState('Tất cả');
  const [venueSearch, setVenueSearch] = useState('');

  // Admin Sub-tab
  const [adminSubTab, setAdminSubTab] = useState('approvals'); // approvals | matches | fees | results | broadcast

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // ==========================================================================
  // ĐỒNG BỘ FIREBASE AUTH & FIRESTORE (NẾU CÓ CẤU HÌNH)
  // ==========================================================================
  useEffect(() => {
    if (!auth) return;
    const initAuth = async () => {
      try {
        if (
          typeof __initial_auth_token !== 'undefined' &&
          __initial_auth_token
        ) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (e) {
        console.warn('Chạy chế độ cục bộ:', e);
      }
    };
    initAuth();
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user || !db) return;
    const unsubPlayers = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'players'),
      (snap) => {
        if (!snap.empty) {
          setPlayers(snap.docs.map((d) => d.data()));
          setIsSeeded(true);
        }
      },
      (err) => console.warn('Players sync:', err)
    );
    const unsubMatches = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'matches'),
      (snap) => {
        if (!snap.empty) {
          setMatches(snap.docs.map((d) => d.data()));
        }
      },
      (err) => console.warn('Matches sync:', err)
    );
    return () => {
      unsubPlayers();
      unsubMatches();
    };
  }, [user]);

  const savePlayerToDB = async (playerObj) => {
    setPlayers((prev) => {
      const exists = prev.some((p) => p.id === playerObj.id);
      return exists
        ? prev.map((p) => (p.id === playerObj.id ? playerObj : p))
        : [playerObj, ...prev];
    });
    if (user && db) {
      try {
        await setDoc(
          doc(
            db,
            'artifacts',
            appId,
            'public',
            'data',
            'players',
            playerObj.id
          ),
          playerObj
        );
      } catch (e) {
        console.error('Lỗi lưu cầu thủ:', e);
      }
    }
  };

  // ==========================================================================
  // HANDLERS: BÁO DANH / RÚT KÈO THỰC TẾ (CHO PHÉP TỰ CHỌN TEAM HOẶC CHỜ XẾP TEAM)
  // ==========================================================================
  const handleToggleJoinMatch = async (
    match,
    targetPlayerId = currentPlayer?.id,
    preferredTeam = null
  ) => {
    if (!targetPlayerId) {
      showToast(
        'Vui lòng chọn tên của bạn ở góc trên bên phải trước khi báo danh!',
        'error'
      );
      return;
    }
    const actor = players.find((p) => p.id === targetPlayerId);
    if (!actor) return;

    if (match.approvalStatus === 'pending' && !isAdmin) {
      showToast(
        'Kèo này đã lên lịch công khai và đang chờ Bầu sô duyệt trước khi mở đăng ký!',
        'error'
      );
      return;
    }
    if (match.isLocked && !isAdmin) {
      showToast('Kèo này đã được Bầu sô chốt sổ danh sách!', 'error');
      return;
    }
    if (match.status === 'completed') {
      showToast('Trận đấu này đã kết thúc!', 'error');
      return;
    }

    const regList = match.registeredIds || [
      ...(match.teamA || []),
      ...(match.teamB || []),
      ...(match.teamC || []),
      ...(match.teamD || []),
      ...(match.unassignedIds || []),
    ];
    const guestCount = (match.guests || []).length;
    const isJoined = regList.includes(targetPlayerId);
    const mode = match.matchMode || 'internal';
    const chosenTeam =
      preferredTeam ||
      selectedTeamChoice[match.id] ||
      (mode === 'challenge' ? 'teamA' : 'random');

    let newRegList = [...regList];
    let newTeamA = [...(match.teamA || [])];
    let newTeamB = [...(match.teamB || [])];
    let newTeamC = [...(match.teamC || [])];
    let newTeamD = [...(match.teamD || [])];
    let newUnassigned = [...(match.unassignedIds || [])];

    const placePlayerIntoTeam = (pid, teamKey) => {
      if (mode === 'challenge' || teamKey === 'teamA') {
        if (!newTeamA.includes(pid)) newTeamA.push(pid);
      } else if (teamKey === 'teamB') {
        if (!newTeamB.includes(pid)) newTeamB.push(pid);
      } else if (
        teamKey === 'teamC' &&
        (mode === 'tour3' || mode === 'tour4')
      ) {
        if (!newTeamC.includes(pid)) newTeamC.push(pid);
      } else if (teamKey === 'teamD' && mode === 'tour4') {
        if (!newTeamD.includes(pid)) newTeamD.push(pid);
      } else {
        // Ô "Danh sách chờ xếp team (Random)"
        if (!newUnassigned.includes(pid)) newUnassigned.push(pid);
      }
    };

    if (isJoined) {
      newRegList = newRegList.filter((id) => id !== targetPlayerId);
      newTeamA = newTeamA.filter((id) => id !== targetPlayerId);
      newTeamB = newTeamB.filter((id) => id !== targetPlayerId);
      newTeamC = newTeamC.filter((id) => id !== targetPlayerId);
      newTeamD = newTeamD.filter((id) => id !== targetPlayerId);
      newUnassigned = newUnassigned.filter((id) => id !== targetPlayerId);

      // Tự động đôn dự bị ngoài slot vào danh sách chờ xếp team nếu có
      const maxMemberSlots = Math.max(1, (match.maxPlayers || 10) - guestCount);
      const officialAfterRemoval = newRegList.slice(0, maxMemberSlots);
      officialAfterRemoval.forEach((id) => {
        const alreadyPlaced =
          newTeamA.includes(id) ||
          newTeamB.includes(id) ||
          newTeamC.includes(id) ||
          newTeamD.includes(id) ||
          newUnassigned.includes(id);
        if (!alreadyPlaced) {
          placePlayerIntoTeam(id, 'random');
        }
      });

      showToast(`${actor.name} đã báo rút khỏi kèo.`);
    } else {
      newRegList.push(targetPlayerId);
      const totalAfterJoin = newRegList.length + guestCount;
      if (totalAfterJoin <= (match.maxPlayers || 10)) {
        placePlayerIntoTeam(targetPlayerId, chosenTeam);
        const teamNames = {
          teamA: 'Team A',
          teamB: 'Team B',
          teamC: 'Team C',
          teamD: 'Team D',
          random: 'Danh sách Chờ Xếp Team (Random)',
        };
        showToast(
          `Chốt kèo thành công! ${actor.name} đã vào ${
            teamNames[chosenTeam] || 'danh sách'
          } (${totalAfterJoin}/${match.maxPlayers}).`
        );
      } else {
        showToast(
          `Đã đủ ${match.maxPlayers} slot. ${actor.name} đã vào Danh sách Chờ / Dự bị!`
        );
      }
    }

    await saveMatchToDB({
      ...match,
      registeredIds: newRegList,
      teamA: newTeamA,
      teamB: newTeamB,
      teamC: newTeamC,
      teamD: newTeamD,
      unassignedIds: newUnassigned,
    });
  };

  // Tự động chia cân bằng 2 đội, 3 đội xoay tour hoặc 4 đội xoay thua vào (gom cả người ở ô Chờ xếp team)
  const handleAutoBalanceTeams = async (match) => {
    const mode = match.matchMode || 'internal';
    if (mode === 'challenge') {
      showToast(
        'Kèo này đang ở chế độ Lập Team Riêng đi bắt kèo đối thủ (tất cả anh em chung 1 đội)!',
        'error'
      );
      return;
    }

    const regList = match.registeredIds || [
      ...(match.teamA || []),
      ...(match.teamB || []),
      ...(match.teamC || []),
      ...(match.teamD || []),
      ...(match.unassignedIds || []),
    ];
    const guestCount = (match.guests || []).length;
    const maxMemberSlots = Math.max(1, (match.maxPlayers || 10) - guestCount);
    const officialIds = regList.slice(0, maxMemberSlots);

    if (officialIds.length < 2) {
      showToast('Cần ít nhất 2 cầu thủ đăng ký để chia đội!', 'error');
      return;
    }

    const posWeight = { GK: 1, FIXO: 2, ALA: 3, PIVO: 4 };
    const officialPlayers = officialIds
      .map((id) => players.find((p) => p.id === id))
      .filter(Boolean)
      .sort((a, b) => {
        const posA = normalizePosition(a.position);
        const posB = normalizePosition(b.position);
        if (posWeight[posA] !== posWeight[posB]) {
          return posWeight[posA] - posWeight[posB];
        }
        return (b.rating || 7.5) - (a.rating || 7.5);
      });

    const numTeams = mode === 'tour4' ? 4 : mode === 'tour3' ? 3 : 2;
    const buckets = Array.from({ length: numTeams }, () => []);

    // Chia kiểu Snake Draft theo số lượng đội (2, 3 hoặc 4 đội)
    officialPlayers.forEach((p, idx) => {
      const round = Math.floor(idx / numTeams);
      const posInRound = idx % numTeams;
      const teamIndex =
        round % 2 === 0 ? posInRound : numTeams - 1 - posInRound;
      buckets[teamIndex].push(p.id);
    });

    await saveMatchToDB({
      ...match,
      teamA: buckets[0] || [],
      teamB: buckets[1] || [],
      teamC: buckets[2] || [],
      teamD: buckets[3] || [],
      unassignedIds: [],
    });
    showToast(
      `Đã chia cân bằng ${numTeams} đội (bao gồm cả danh sách chờ xếp team)!`
    );
  };

  // Xuất tin nhắn báo kèo chuẩn định dạng Zalo / Messenger cho Bầu sô
  const handleCopyZaloMessage = (match) => {
    const regList = match.registeredIds || [
      ...(match.teamA || []),
      ...(match.teamB || []),
      ...(match.teamC || []),
      ...(match.teamD || []),
    ];
    const guests = match.guests || [];
    const maxSlots = match.maxPlayers || 10;
    const totalCount = regList.length + guests.length;
    const mode = match.matchMode || 'internal';
    const isChallenge = mode === 'challenge';

    const ourTeamTotalFee =
      isChallenge && match.feeSplitRatio === '50/50'
        ? Math.ceil((match.totalPitchFee || 0) / 2)
        : match.totalPitchFee || 0;
    const feePerHead = Math.ceil(
      ourTeamTotalFee / (Math.min(totalCount, maxSlots) || maxSlots)
    );
    const missingSlots = Math.max(0, maxSlots - totalCount);

    const mapLink =
      match.mapUrl ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${match.venue} ${match.address || 'TPHCM'}`
      )}`;

    const formatTeamList = (ids) =>
      (ids || [])
        .map((id, i) => {
          const p = players.find((item) => item.id === id);
          const paid = match.paidPlayers?.includes(id) ? '✅' : '⏳';
          return p
            ? `  ${i + 1}. ${p.name} (${normalizePosition(p.position)}) ${paid}`
            : '';
        })
        .filter(Boolean)
        .join('\n') || '  (Chưa xếp người)';

    const guestLines =
      guests.length > 0
        ? `\n🤝 BẠN MỜI / KHÁCH VÃNG LAI (${guests.length} người):\n` +
          guests
            .map((g) => {
              const inviter = players.find((item) => item.id === g.invitedBy);
              return `  + ${g.name} (${g.position || 'ALA'}) - Bạn của ${
                inviter?.name || 'Hội'
              } ${g.paid ? '✅' : '⏳'}`;
            })
            .join('\n')
        : '';

    let lineupSection = '';
    if (isChallenge) {
      lineupSection = `⚔️ THỂ THỨC: TEAM RIÊNG ĐI BẮT KÈO vs ${
        match.opponentName || 'ĐỘI ĐỐI THỦ'
      }
📞 Liên hệ đội bạn: ${match.opponentContact || 'Đang cập nhật'}
💵 Chia tiền sân: ${
        match.feeSplitRatio || '50/50'
      } (Phần team mình: ${formatVND(ourTeamTotalFee)} ~ ${formatVND(
        feePerHead
      )}/người)

🛡️ ĐỘI HÌNH TEAM MÌNH RA SÂN (${totalCount}/${maxSlots} người):
${formatTeamList(regList.slice(0, maxSlots))}${guestLines}`;
    } else if (mode === 'tour3') {
      lineupSection = `🔄 THỂ THỨC: 3 TEAM ĐÁ XOAY TOUR (Vòng tròn / 2 bàn nghỉ)
💰 Tiền sân: ${formatVND(match.totalPitchFee)} (~${formatVND(feePerHead)}/người)

⚪ TEAM A - ÁO TRẮNG (${(match.teamA || []).length} người):
${formatTeamList(match.teamA)}

⚫ TEAM B - ÁO ĐEN (${(match.teamB || []).length} người):
${formatTeamList(match.teamB)}

🟠 TEAM C - ÁO BIB CAM/XANH (${(match.teamC || []).length} người):
${formatTeamList(match.teamC)}${guestLines}`;
    } else if (mode === 'tour4') {
      lineupSection = `🔥 THỂ THỨC: 4 TEAM XOAY THUA VÀO (Đội thua ra, đội ngoài vào)
💰 Tiền sân: ${formatVND(match.totalPitchFee)} (~${formatVND(feePerHead)}/người)

⚪ TEAM A (${(match.teamA || []).length} người):
${formatTeamList(match.teamA)}

⚫ TEAM B (${(match.teamB || []).length} người):
${formatTeamList(match.teamB)}

🟠 TEAM C (${(match.teamC || []).length} người):
${formatTeamList(match.teamC)}

🔵 TEAM D (${(match.teamD || []).length} người):
${formatTeamList(match.teamD)}${guestLines}`;
    } else {
      lineupSection = `💰 Tiền sân 5: ${formatVND(
        match.totalPitchFee
      )} (~${formatVND(feePerHead)}/người)

⚪ ĐỘI A (ÁO SÁNG - ${(match.teamA || []).length} người):
${formatTeamList(match.teamA)}

⚫ ĐỘI B (ÁO TỐI - ${(match.teamB || []).length} người):
${formatTeamList(match.teamB)}${guestLines}`;
    }

    const text = `⚽ CHỐT KÈO SÂN 5: ${match.title.toUpperCase()} ⚽
⏰ Thời gian: ${match.time} - Ngày ${match.date
      .split('-')
      .reverse()
      .join('/')} (${match.duration || 90} phút)
🏟️ Sân bóng: ${match.venue} ${match.district ? `(${match.district})` : ''}
📍 Địa chỉ: ${match.address || 'TP.HCM'}
🗺️ Google Maps: ${mapLink}
👕 Trang phục: ${match.jerseyRule || 'Áo Sáng vs Áo Tối'}
💳 CK Quỹ sân: ${match.bankInfo || 'Đóng trực tiếp trên sân'}

👥 QUÂN SỐ: ${totalCount}/${maxSlots} slot ${
      missingSlots > 0
        ? `(CÒN TUYỂN THÊM ${missingSlots} NGƯỜI!)`
        : '(ĐÃ ĐỦ QUÂN SỐ!)'
    }

${lineupSection}

📌 Lưu ý: ${match.note || 'Anh em có mặt trước 15p khởi động, ai bận báo sớm!'}
(✅: Đã đóng tiền sân | ⏳: Chưa đóng)`;

    navigator.clipboard?.writeText(text);
    showToast('Đã sao chép tin nhắn chốt kèo Zalo!');
  };

  // ==========================================================================
  // HANDLERS: BẦU SÔ / ADMIN MODE (MÃ PIN LINH HOẠT, MẶC ĐỊNH: 5320)
  // ==========================================================================
  const handleToggleAdmin = () => {
    if (isAdmin) {
      setIsAdmin(false);
      if (activeTab === 'admin') setActiveTab('matches');
      showToast('Đã chuyển sang chế độ Cầu thủ');
    } else {
      setShowPinModal(true);
      setPinInput('');
      setPinError('');
    }
  };

  const handleVerifyPin = (e) => {
    e.preventDefault();
    if (pinInput === adminPin) {
      setIsAdmin(true);
      setShowPinModal(false);
      setActiveTab('admin');
      showToast('Đã kích hoạt Cổng Quản Trị Ban Tổ Chức / Bầu Sô!');
    } else {
      setPinError('Mã PIN chưa đúng. Vui lòng thử lại!');
    }
  };

  const deletePlayerFromDB = async (playerId) => {
    setPlayers((prev) => prev.filter((p) => p.id !== playerId));
    if (user) {
      try {
        await deleteDoc(
          doc(db, 'artifacts', appId, 'public', 'data', 'players', playerId)
        );
      } catch (e) {
        console.error('Lỗi xóa cầu thủ:', e);
      }
    }
  };

  const saveMatchToDB = async (matchObj) => {
    setMatches((prev) => {
      const exists = prev.some((m) => m.id === matchObj.id);
      return exists
        ? prev.map((m) => (m.id === matchObj.id ? matchObj : m))
        : [matchObj, ...prev];
    });
    if (user) {
      try {
        await setDoc(
          doc(db, 'artifacts', appId, 'public', 'data', 'matches', matchObj.id),
          matchObj
        );
      } catch (e) {
        console.error('Lỗi lưu trận đấu:', e);
      }
    }
  };

  const deleteMatchFromDB = async (matchId) => {
    setMatches((prev) => prev.filter((m) => m.id !== matchId));
    if (user) {
      try {
        await deleteDoc(
          doc(db, 'artifacts', appId, 'public', 'data', 'matches', matchId)
        );
      } catch (e) {
        console.error('Lỗi xóa trận đấu:', e);
      }
    }
  };

  const saveAnnouncementToDB = async (annObj) => {
    setAnnouncements((prev) => [annObj, ...prev]);
    if (user) {
      try {
        await setDoc(
          doc(
            db,
            'artifacts',
            appId,
            'public',
            'data',
            'announcements',
            annObj.id
          ),
          annObj
        );
      } catch (e) {
        console.error('Lỗi lưu thông báo:', e);
      }
    }
  };

  // ==========================================================================
  // COMPUTED DATA
  // ==========================================================================
  const approvedPlayers = useMemo(
    () => players.filter((p) => p.status === 'approved'),
    [players]
  );

  const pendingPlayers = useMemo(
    () => players.filter((p) => p.status === 'pending'),
    [players]
  );

  const pendingMatches = useMemo(
    () => matches.filter((m) => m.approvalStatus === 'pending'),
    [matches]
  );

  const currentPlayer = useMemo(
    () =>
      approvedPlayers.find((p) => p.id === currentPlayerId) ||
      approvedPlayers[0],
    [approvedPlayers, currentPlayerId]
  );

  const selectedMatch = useMemo(
    () => matches.find((m) => m.id === selectedMatchId) || null,
    [matches, selectedMatchId]
  );

  const sortedMatches = useMemo(() => {
    return [...matches].sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      if (a.status === 'upcoming' && b.status !== 'upcoming') return -1;
      if (a.status !== 'upcoming' && b.status === 'upcoming') return 1;
      return b.date.localeCompare(a.date);
    });
  }, [matches]);

  // ==========================================================================
  // RENDER UI CHÍNH
  // ==========================================================================
  return (
    <div className="min-h-screen bg-[#0A0E17] text-slate-100 font-sans pb-24 md:pb-12 selection:bg-[#00FF87] selection:text-slate-950">
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 max-w-sm">
          <div
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-2xl border backdrop-blur-md text-sm font-bold ${
              toast.type === 'error'
                ? 'bg-rose-950/95 border-rose-500/60 text-rose-200'
                : 'bg-emerald-950/95 border-[#00FF87]/50 text-emerald-100'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#00FF87] shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* TOP NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#0A0E17]/90 backdrop-blur-xl border-b border-slate-800/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Logo */}
          <div
            onClick={() => setActiveTab('matches')}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00FF87] to-emerald-600 flex items-center justify-center text-slate-950 font-black text-lg shadow-lg shadow-[#00FF87]/20">
              5
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-lg tracking-tight text-white">
                  PITCH<span className="text-[#00FF87]">532</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-[#00FF87]/15 text-[#00FF87] border border-[#00FF87]/30">
                  Sân 5 Thủ Đức
                </span>
              </div>
              <p className="text-[10px] text-slate-400 hidden sm:block">
                Quản lý kèo sân 5 • Bắt kèo • Xoay tour 3-4 team
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            {[
              { id: 'matches', label: 'Lịch Ra Sân', icon: Calendar },
              { id: 'venues', label: 'Sân 5 Thủ Đức & HCM', icon: MapPin },
              { id: 'leaderboard', label: 'Bảng Xếp Hạng', icon: Trophy },
              { id: 'players', label: 'Cầu Thủ', icon: Users },
              ...(isAdmin
                ? [{ id: 'admin', label: 'Cổng Bầu Sô', icon: Shield }]
                : []),
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-bold transition-all ${
                    isActive
                      ? tab.id === 'admin'
                        ? 'bg-amber-400 text-slate-950 shadow-md'
                        : 'bg-[#00FF87] text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.id === 'admin' &&
                    pendingPlayers.length + pendingMatches.length > 0 && (
                      <span className="ml-0.5 px-1.5 py-0.2 text-[10px] font-black rounded-full bg-rose-500 text-white">
                        {pendingPlayers.length + pendingMatches.length}
                      </span>
                    )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Chọn danh tính cầu thủ & Nút Bầu Sô */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5">
              <span className="text-[11px] text-slate-400 font-semibold">
                Tôi là:
              </span>
              <select
                value={currentPlayer?.id || ''}
                onChange={(e) => setCurrentPlayerId(e.target.value)}
                className="bg-transparent text-xs font-extrabold text-[#00FF87] focus:outline-none cursor-pointer max-w-[130px] truncate"
              >
                {approvedPlayers.map((p) => (
                  <option
                    key={p.id}
                    value={p.id}
                    className="bg-slate-900 text-white"
                  >
                    {p.name} (#{p.number})
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setShowRegisterPlayerModal(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold border border-slate-700 transition"
            >
              <UserPlus className="w-3.5 h-3.5 text-[#00FF87]" />
              <span className="hidden md:inline">Ghi Danh</span>
            </button>

            <button
              onClick={handleToggleAdmin}
              className={`relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition border ${
                isAdmin
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-amber-400/50'
              }`}
            >
              {isAdmin ? (
                <Unlock className="w-3.5 h-3.5" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-amber-400" />
              )}
              <span>{isAdmin ? 'Bầu Sô: BẬT' : 'Bầu Sô / BTC'}</span>
              {!isAdmin &&
                pendingPlayers.length + pendingMatches.length > 0 && (
                  <span className="px-1.5 py-0.2 text-[10px] font-black rounded-full bg-rose-500 text-white">
                    {pendingPlayers.length + pendingMatches.length}
                  </span>
                )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE BOTTOM BAR */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0D1320]/95 backdrop-blur-xl border-t border-slate-800 flex justify-around py-2 px-1">
        {[
          { id: 'matches', label: 'Lịch Kèo', icon: Calendar },
          { id: 'venues', label: 'Sân Thủ Đức', icon: MapPin },
          { id: 'leaderboard', label: 'BXH', icon: Trophy },
          { id: 'players', label: 'Cầu Thủ', icon: Users },
          ...(isAdmin ? [{ id: 'admin', label: 'Bầu Sô', icon: Shield }] : []),
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[10px] font-bold ${
                isActive
                  ? tab.id === 'admin'
                    ? 'text-amber-400'
                    : 'text-[#00FF87]'
                  : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* BANNER THÔNG BÁO TỪ BẦU SÔ */}
        {announcements.length > 0 && activeTab !== 'admin' && (
          <div className="bg-gradient-to-r from-[#11241C] via-[#121B2B] to-[#111827] border border-[#00FF87]/30 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-[#00FF87]/15 text-[#00FF87] shrink-0 mt-0.5">
                <Megaphone className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#00FF87] text-slate-950">
                    Thông báo hội
                  </span>
                  <h4 className="font-extrabold text-sm text-white">
                    {announcements[0].title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  {announcements[0].content}
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowCreateMatchModal(true)}
              className="self-start sm:self-center shrink-0 px-3.5 py-2 rounded-xl bg-[#00FF87] hover:bg-emerald-400 text-slate-950 text-xs font-black flex items-center gap-1.5 transition"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              Lên Kèo Sân 5
            </button>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 1: LỊCH RA SÂN & BÁO DANH THỰC TẾ (4 THỂ THỨC SÂN 5)            */}
        {/* ================================================================== */}
        {activeTab === 'matches' && (
          <div className="space-y-6">
            {/* Header & Quick Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Lịch Ra Sân 5{' '}
                  <span className="text-[#00FF87]">Thủ Đức & TP.HCM</span>
                </h1>
                <p className="text-sm text-slate-400 mt-0.5">
                  Đá chia đôi, bắt kèo giao hữu, xoay tour 3 team hoặc 4 team
                  xoay thua vào • Có thể mời thêm bạn đi cùng.
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
                  {[
                    { id: 'all', label: 'Tất cả' },
                    { id: 'upcoming', label: 'Đang mở kèo' },
                    { id: 'completed', label: 'Đã đá xong' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setMatchFilter(f.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                        matchFilter === f.id
                          ? 'bg-slate-800 text-[#00FF87]'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setShowCreateMatchModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-[#00FF87] hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black flex items-center gap-1.5 shadow-lg shadow-[#00FF87]/20 transition"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  Tạo Kèo Mới
                </button>
              </div>
            </div>

            {/* Mobile Identity Bar */}
            <div className="sm:hidden flex items-center justify-between bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5">
              <span className="text-xs text-slate-400 font-semibold">
                Báo danh dưới tên:
              </span>
              <select
                value={currentPlayer?.id || ''}
                onChange={(e) => setCurrentPlayerId(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-extrabold text-[#00FF87]"
              >
                {approvedPlayers.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (#{p.number})
                  </option>
                ))}
              </select>
            </div>

            {/* Danh sách trận đấu */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {sortedMatches
                .filter((m) => {
                  // Kèo đang chờ duyệt chỉ hiển thị cho Bầu sô hoặc người tạo thấy trạng thái chờ
                  if (matchFilter === 'all') return true;
                  return m.status === matchFilter;
                })
                .map((match) => {
                  const regList = match.registeredIds || [
                    ...(match.teamA || []),
                    ...(match.teamB || []),
                    ...(match.teamC || []),
                    ...(match.teamD || []),
                  ];
                  const guests = match.guests || [];
                  const maxSlots = match.maxPlayers || 10;
                  const totalJoined = regList.length + guests.length;
                  const officialCount = Math.min(totalJoined, maxSlots);
                  const waitlistCount = Math.max(0, totalJoined - maxSlots);
                  const isJoined =
                    currentPlayer && regList.includes(currentPlayer.id);
                  const mode = match.matchMode || 'internal';
                  const isChallenge = mode === 'challenge';
                  const isPendingApproval = match.approvalStatus === 'pending';

                  const ourTeamTotalFee =
                    isChallenge && match.feeSplitRatio === '50/50'
                      ? Math.ceil((match.totalPitchFee || 0) / 2)
                      : match.totalPitchFee || 0;
                  const feePerHead = Math.ceil(
                    ourTeamTotalFee / (officialCount || maxSlots)
                  );

                  const mapLink =
                    match.mapUrl ||
                    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${match.venue} ${match.address || 'TPHCM'}`
                    )}`;

                  const modeBadge = {
                    internal: {
                      label: '⚽ Chia Đôi Nội Bộ',
                      color:
                        'bg-[#00FF87]/15 text-[#00FF87] border-[#00FF87]/30',
                    },
                    challenge: {
                      label: `⚔️ Bắt Kèo vs ${match.opponentName || 'Đối Thủ'}`,
                      color:
                        'bg-orange-500/20 text-orange-300 border-orange-500/40',
                    },
                    tour3: {
                      label: '🔄 3 Team Xoay Tour',
                      color:
                        'bg-amber-500/20 text-amber-300 border-amber-500/40',
                    },
                    tour4: {
                      label: '🔥 4 Team Xoay Thua Vào',
                      color: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
                    },
                  }[mode] || {
                    label: '⚽ Sân 5',
                    color: 'bg-slate-800 text-slate-300 border-slate-700',
                  };

                  return (
                    <div
                      key={match.id}
                      className={`rounded-2xl bg-[#111827] border transition-all p-5 flex flex-col justify-between shadow-xl ${
                        isPendingApproval
                          ? 'border-amber-400/60 bg-amber-950/10'
                          : match.isPinned
                          ? 'border-[#00FF87]/50 shadow-[#00FF87]/5'
                          : 'border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        {/* Badges */}
                        <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {isPendingApproval && (
                              <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded bg-amber-400 text-slate-950 animate-pulse">
                                ⏳ Đang Chờ Bầu Sô Duyệt
                              </span>
                            )}
                            {match.isPinned && !isPendingApproval && (
                              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-amber-400 text-slate-950">
                                ⭐ Kèo Tâm Điểm
                              </span>
                            )}
                            <span
                              className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                                match.status === 'completed'
                                  ? 'bg-slate-800 text-slate-300 border-slate-700'
                                  : isPendingApproval
                                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                                  : 'bg-[#00FF87]/15 text-[#00FF87] border-[#00FF87]/30'
                              }`}
                            >
                              {match.status === 'completed'
                                ? 'Đã Kết Thúc'
                                : isPendingApproval
                                ? 'Công khai • Đã lên lịch, chờ duyệt'
                                : 'Đang Tuyển Quân'}
                            </span>
                            <span
                              className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${modeBadge.color}`}
                            >
                              {modeBadge.label}
                            </span>
                            {match.district && (
                              <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                                {match.district}
                              </span>
                            )}
                          </div>

                          {/* Tiền sân chia đầu người */}
                          <div className="flex items-center gap-1 text-xs font-extrabold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
                            <Wallet className="w-3.5 h-3.5" />
                            <span>~{formatVND(feePerHead)}/người</span>
                          </div>
                        </div>

                        {/* Title & Tỷ số nếu đã đá */}
                        <div className="flex items-start justify-between gap-3">
                          <h3
                            onClick={() => setSelectedMatchId(match.id)}
                            className="text-lg sm:text-xl font-black text-white hover:text-[#00FF87] cursor-pointer transition leading-snug"
                          >
                            {match.title}
                          </h3>
                          {match.status === 'completed' && (
                            <div className="shrink-0 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-center">
                              <div className="text-base font-black text-[#00FF87]">
                                {match.scoreA} - {match.scoreB}
                              </div>
                              <div className="text-[9px] text-slate-400 uppercase font-bold">
                                Tỷ số
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Thông tin giờ, sân, chỉ đường & màu áo */}
                        <div className="mt-3 space-y-1.5 text-xs sm:text-sm text-slate-300">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-[#00FF87] shrink-0" />
                            <span className="font-bold text-white">
                              {match.time}
                            </span>
                            <span>
                              • Ngày {match.date.split('-').reverse().join('/')}
                            </span>
                            <span className="text-slate-500">
                              ({match.duration || 90} phút)
                            </span>
                          </div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2">
                              <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                              <div>
                                <span className="font-bold text-white">
                                  {match.venue}
                                </span>
                                {match.address && (
                                  <span className="block text-xs text-slate-400">
                                    {match.address}
                                  </span>
                                )}
                              </div>
                            </div>
                            <a
                              href={mapLink}
                              target="_blank"
                              rel="noreferrer"
                              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 text-[11px] font-bold border border-sky-500/30 transition"
                            >
                              <span>Google Maps</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-400">
                            <Shirt className="w-4 h-4 text-amber-400 shrink-0" />
                            <span>
                              {match.jerseyRule || 'Áo Sáng vs Áo Tối'}
                            </span>
                          </div>
                        </div>

                        {/* Thanh tiến độ quân số */}
                        <div className="mt-4 bg-slate-950/70 p-3 rounded-xl border border-slate-800/90">
                          <div className="flex justify-between items-center text-xs font-bold mb-1.5">
                            <span className="text-slate-300">
                              Quân số:{' '}
                              <strong className="text-white">
                                {totalJoined}/{maxSlots}
                              </strong>{' '}
                              {guests.length > 0 && (
                                <span className="text-amber-300">
                                  ({regList.length} hội + {guests.length} bạn
                                  mời)
                                </span>
                              )}
                            </span>
                            {waitlistCount > 0 ? (
                              <span className="text-amber-400">
                                +{waitlistCount} dự bị chờ
                              </span>
                            ) : totalJoined < maxSlots ? (
                              <span className="text-[#00FF87]">
                                Còn {maxSlots - totalJoined} slot trống
                              </span>
                            ) : (
                              <span className="text-emerald-400">
                                Đã đủ kèo!
                              </span>
                            )}
                          </div>
                          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                totalJoined >= maxSlots
                                  ? 'bg-amber-400'
                                  : 'bg-[#00FF87]'
                              }`}
                              style={{
                                width: `${Math.min(
                                  100,
                                  (totalJoined / maxSlots) * 100
                                )}%`,
                              }}
                            />
                          </div>

                          {/* Avatar nhanh các cầu thủ đã đăng ký */}
                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="flex -space-x-2 overflow-hidden">
                              {regList.slice(0, 10).map((pid) => {
                                const p = players.find(
                                  (item) => item.id === pid
                                );
                                if (!p) return null;
                                return (
                                  <div
                                    key={pid}
                                    title={p.name}
                                    className={`w-7 h-7 rounded-full bg-gradient-to-br ${p.avatarBg} border-2 border-slate-950 flex items-center justify-center text-[10px] font-black text-white overflow-hidden`}
                                  >
                                    {p.avatarUrl ? (
                                      <img
                                        src={p.avatarUrl}
                                        alt={p.name}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      p.number
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                            {(match.unassignedIds || []).length > 0 && (
                              <span className="text-[11px] font-bold text-amber-300">
                                🎲 {(match.unassignedIds || []).length} chờ xếp
                                team
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons & Chọn Team Khi Đăng Ký */}
                      <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-2">
                        {isPendingApproval && (
                          <div className="px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs font-bold flex items-center justify-between gap-2">
                            <span>
                              📢 Trận đấu do{' '}
                              <strong>{match.createdBy || 'thành viên'}</strong>{' '}
                              lên lịch • <strong>Đang chờ Bầu sô duyệt</strong>
                            </span>
                            {isAdmin && (
                              <button
                                onClick={async () => {
                                  await saveMatchToDB({
                                    ...match,
                                    approvalStatus: 'approved',
                                  });
                                  showToast(
                                    `Đã phê duyệt kèo "${match.title}"!`
                                  );
                                }}
                                className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shrink-0"
                              >
                                ✓ Duyệt Ngay
                              </button>
                            )}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center gap-2">
                          {match.status === 'upcoming' &&
                            !isPendingApproval && (
                              <>
                                {!isJoined && mode !== 'challenge' && (
                                  <select
                                    value={
                                      selectedTeamChoice[match.id] || 'random'
                                    }
                                    onChange={(e) =>
                                      setSelectedTeamChoice((prev) => ({
                                        ...prev,
                                        [match.id]: e.target.value,
                                      }))
                                    }
                                    className="px-2.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-extrabold text-amber-300 focus:border-[#00FF87] focus:outline-none"
                                  >
                                    <option value="random">
                                      🎲 Chờ Xếp Team (Random)
                                    </option>
                                    <option value="teamA">⚪ Vào Team A</option>
                                    <option value="teamB">⚫ Vào Team B</option>
                                    {(mode === 'tour3' || mode === 'tour4') && (
                                      <option value="teamC">
                                        🟠 Vào Team C
                                      </option>
                                    )}
                                    {mode === 'tour4' && (
                                      <option value="teamD">
                                        🔵 Vào Team D
                                      </option>
                                    )}
                                  </select>
                                )}

                                <button
                                  onClick={() =>
                                    handleToggleJoinMatch(
                                      match,
                                      currentPlayer?.id,
                                      selectedTeamChoice[match.id] ||
                                        (mode === 'challenge'
                                          ? 'teamA'
                                          : 'random')
                                    )
                                  }
                                  className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition ${
                                    isJoined
                                      ? 'bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/40'
                                      : 'bg-[#00FF87] hover:bg-emerald-400 text-slate-950 shadow-lg shadow-[#00FF87]/15'
                                  }`}
                                >
                                  {isJoined ? (
                                    <>
                                      <X className="w-4 h-4" /> Báo Bận / Rút
                                      Kèo
                                    </>
                                  ) : (
                                    <>
                                      <Check className="w-4 h-4 stroke-[3]" />{' '}
                                      Đăng Ký Đá Ngay
                                    </>
                                  )}
                                </button>
                              </>
                            )}

                          <button
                            onClick={() => setSelectedMatchId(match.id)}
                            className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-bold transition ml-auto"
                          >
                            Đội Hình & Mời Bạn
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 2: DANH BẠ SÂN 5 THỦ ĐỨC, QUẬN 9 & TP.HCM                      */}
        {/* ================================================================== */}
        {activeTab === 'venues' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
                  <Compass className="w-7 h-7 text-[#00FF87]" />
                  Danh Bạ Sân 5{' '}
                  <span className="text-[#00FF87]">Thủ Đức & TP.HCM</span>
                </h1>
                <p className="text-sm text-slate-400 mt-0.5">
                  Tổng hợp đầy đủ 34 cụm sân 5 tại Quận 9, Thủ Đức, Quận 2 và
                  các quận trung tâm TP.HCM kèm chỉ đường Google Maps.
                </p>
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={venueSearch}
                  onChange={(e) => setVenueSearch(e.target.value)}
                  placeholder="Tìm tên sân, đường Lê Văn Việt..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00FF87]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {HCMC_DISTRICTS.map((dist) => (
                <button
                  key={dist}
                  onClick={() => setVenueDistrictFilter(dist)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                    venueDistrictFilter === dist
                      ? 'bg-[#00FF87] text-slate-950 shadow'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                  }`}
                >
                  {dist}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {HCMC_5V5_VENUES.filter((v) => {
                const matchDist =
                  venueDistrictFilter === 'Tất cả' ||
                  v.district === venueDistrictFilter;
                const q = venueSearch.toLowerCase();
                const matchQuery =
                  !q ||
                  v.name.toLowerCase().includes(q) ||
                  v.address.toLowerCase().includes(q) ||
                  v.district.toLowerCase().includes(q);
                return matchDist && matchQuery;
              }).map((venue) => (
                <div
                  key={venue.id}
                  className="bg-[#111827] border border-slate-800 hover:border-[#00FF87]/40 rounded-2xl p-5 flex flex-col justify-between transition shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                        {venue.district}
                      </span>
                      <span className="text-xs font-extrabold text-amber-400">
                        ~{formatVND(venue.priceRange)}/90p
                      </span>
                    </div>
                    <h3 className="text-base font-black text-white leading-snug">
                      {venue.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1.5 flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                      <span>{venue.address}</span>
                    </p>
                    <p className="text-xs text-slate-300 mt-2 bg-slate-950/70 p-2.5 rounded-xl border border-slate-800/80">
                      ⚽ {venue.surface}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-2">
                    <a
                      href={venue.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2 px-3 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 text-xs font-extrabold flex items-center justify-center gap-1.5 transition"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      Chỉ Đường Maps
                    </a>
                    <button
                      onClick={() => setShowCreateMatchModal(true)}
                      className="py-2 px-3 rounded-xl bg-[#00FF87] hover:bg-emerald-400 text-slate-950 text-xs font-black transition"
                    >
                      + Đặt Kèo
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 3: BẢNG XẾP HẠNG THÀNH TÍCH THỰC TẾ                            */}
        {/* ================================================================== */}
        {activeTab === 'leaderboard' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
                  <Trophy className="w-7 h-7 text-amber-400" />
                  Bảng Vàng Thành Tích Thực Tế
                </h1>
                <p className="text-sm text-slate-400 mt-0.5">
                  Thống kê bàn thắng, kiến tạo, số trận ra sân và điểm uy tín
                  đúng giờ của anh em trong hội.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
                {[
                  { id: 'goals', label: '⚽ Vua Phá Lưới' },
                  { id: 'assists', label: '🎯 Vua Kiến Tạo' },
                  { id: 'matches', label: '🔥 Chuyên Cần Nhất' },
                  { id: 'rating', label: '⭐ Rating Cao Nhất' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setLeaderboardFilter(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                      leaderboardFilter === cat.id
                        ? 'bg-[#00FF87] text-slate-950'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {(() => {
              const sorted = [...approvedPlayers].sort(
                (a, b) =>
                  (b[leaderboardFilter] || 0) - (a[leaderboardFilter] || 0)
              );
              const top3 = sorted.slice(0, 3);

              return (
                <>
                  {/* Top 3 Podium */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {top3.map((p, idx) => {
                      const rankColors = [
                        'from-amber-500/25 via-slate-900 to-slate-950 border-amber-400/60',
                        'from-slate-400/20 via-slate-900 to-slate-950 border-slate-400/50',
                        'from-orange-600/20 via-slate-900 to-slate-950 border-orange-500/50',
                      ];
                      const medals = ['🥇 HẠNG 1', '🥈 HẠNG 2', '🥉 HẠNG 3'];
                      return (
                        <div
                          key={p.id}
                          onClick={() => setSelectedPlayerDetail(p)}
                          className={`rounded-2xl bg-gradient-to-b ${rankColors[idx]} border p-5 cursor-pointer hover:-translate-y-1 transition shadow-xl`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black px-2.5 py-1 rounded-full bg-slate-950/80 text-amber-300 border border-amber-400/30">
                              {medals[idx]}
                            </span>
                            <span className="text-xs font-bold text-slate-400">
                              Uy tín:{' '}
                              <strong className="text-[#00FF87]">
                                {p.attendanceScore}%
                              </strong>
                            </span>
                          </div>
                          <div className="mt-4 flex items-center gap-3.5">
                            <div
                              className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.avatarBg} flex items-center justify-center text-white font-black text-xl shadow-lg overflow-hidden`}
                            >
                              {p.avatarUrl ? (
                                <img
                                  src={p.avatarUrl}
                                  alt={p.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                `#${p.number}`
                              )}
                            </div>
                            <div>
                              <h3 className="font-black text-white text-lg">
                                {p.name}
                              </h3>
                              <p className="text-xs text-slate-400">
                                {p.nickname} • {normalizePosition(p.position)}
                              </p>
                            </div>
                          </div>
                          <div className="mt-4 pt-3 border-t border-slate-800/80 flex justify-between items-center">
                            <span className="text-xs text-slate-400 font-semibold">
                              {p.matches} trận • {p.mvp} MVP
                            </span>
                            <span className="text-xl font-black text-[#00FF87]">
                              {leaderboardFilter === 'goals' &&
                                `${p.goals} Bàn`}
                              {leaderboardFilter === 'assists' &&
                                `${p.assists} Kiến tạo`}
                              {leaderboardFilter === 'matches' &&
                                `${p.matches} Trận`}
                              {leaderboardFilter === 'rating' &&
                                `${Number(p.rating).toFixed(1)} Điểm`}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Full Table */}
                  <div className="bg-[#111827] border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-800 bg-slate-950/60 text-[11px] font-black uppercase text-slate-400">
                            <th className="py-3.5 px-4">Hạng</th>
                            <th className="py-3.5 px-4">Cầu thủ</th>
                            <th className="py-3.5 px-3 text-center">Vị trí</th>
                            <th className="py-3.5 px-3 text-center">Số Trận</th>
                            <th className="py-3.5 px-3 text-center">
                              Bàn Thắng
                            </th>
                            <th className="py-3.5 px-3 text-center">
                              Kiến Tạo
                            </th>
                            <th className="py-3.5 px-3 text-center">MVP</th>
                            <th className="py-3.5 px-3 text-center">
                              Uy Tín Giờ
                            </th>
                            <th className="py-3.5 px-4 text-right">Rating</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/70 text-sm">
                          {sorted.map((p, index) => (
                            <tr
                              key={p.id}
                              onClick={() => setSelectedPlayerDetail(p)}
                              className="hover:bg-slate-800/40 cursor-pointer transition"
                            >
                              <td className="py-3 px-4 font-black text-slate-300">
                                #{index + 1}
                              </td>
                              <td className="py-3 px-4">
                                <div className="font-bold text-white">
                                  {p.name}
                                </div>
                                <div className="text-xs text-slate-400">
                                  {p.nickname}
                                </div>
                              </td>
                              <td className="py-3 px-3 text-center">
                                <span
                                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded border ${
                                    POSITIONS[normalizePosition(p.position)]
                                      ?.color
                                  }`}
                                >
                                  {normalizePosition(p.position)}
                                </span>
                              </td>
                              <td className="py-3 px-3 text-center font-bold text-slate-200">
                                {p.matches}
                              </td>
                              <td className="py-3 px-3 text-center font-black text-[#00FF87]">
                                {p.goals}
                              </td>
                              <td className="py-3 px-3 text-center font-bold text-sky-400">
                                {p.assists}
                              </td>
                              <td className="py-3 px-3 text-center font-bold text-amber-400">
                                {p.mvp}
                              </td>
                              <td className="py-3 px-3 text-center">
                                <span className="text-xs font-extrabold text-emerald-400">
                                  {p.attendanceScore}%
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right font-black text-white">
                                {Number(p.rating).toFixed(1)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 4: DANH SÁCH THÀNH VIÊN & THẺ CẦU THỦ                         */}
        {/* ================================================================== */}
        {activeTab === 'players' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white">
                  Danh Sách Cầu Thủ{' '}
                  <span className="text-[#00FF87]">
                    ({approvedPlayers.length})
                  </span>
                </h1>
                <p className="text-sm text-slate-400 mt-0.5">
                  Hồ sơ thực tế, vị trí sở trường sân 5 (GK - FIXO - ALA - PIVO)
                  và lịch sử ra sân.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={playerSearch}
                    onChange={(e) => setPlayerSearch(e.target.value)}
                    placeholder="Tìm tên, biệt danh..."
                    className="pl-9 pr-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00FF87]"
                  />
                </div>

                <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
                  {['ALL', 'GK', 'FIXO', 'ALA', 'PIVO'].map((pos) => (
                    <button
                      key={pos}
                      onClick={() => setPlayerPosFilter(pos)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition ${
                        playerPosFilter === pos
                          ? 'bg-[#00FF87] text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {pos === 'ALL' ? 'Tất cả' : pos}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setShowRegisterPlayerModal(true)}
                  className="px-3.5 py-2 rounded-xl bg-[#00FF87] text-slate-950 text-xs font-black flex items-center gap-1.5"
                >
                  <UserPlus className="w-4 h-4" />
                  Đăng Ký Hồ Sơ
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {approvedPlayers
                .filter((p) => {
                  const matchPos =
                    playerPosFilter === 'ALL' ||
                    normalizePosition(p.position) === playerPosFilter;
                  const matchSearch =
                    p.name.toLowerCase().includes(playerSearch.toLowerCase()) ||
                    (p.nickname || '')
                      .toLowerCase()
                      .includes(playerSearch.toLowerCase()) ||
                    (p.area || '')
                      .toLowerCase()
                      .includes(playerSearch.toLowerCase());
                  return matchPos && matchSearch;
                })
                .map((player) => (
                  <RealPlayerCard
                    key={player.id}
                    player={player}
                    isAdmin={isAdmin}
                    onSelect={(p) => setSelectedPlayerDetail(p)}
                    onEditPlayer={(p) => setEditingPlayer(p)}
                  />
                ))}
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 5: CỔNG ĐIỀU HÀNH BẦU SÔ / BAN TỔ CHỨC (ADMIN PORTAL)           */}
        {/* ================================================================== */}
        {activeTab === 'admin' && isAdmin && (
          <AdminPortal
            players={players}
            pendingPlayers={pendingPlayers}
            pendingMatches={pendingMatches}
            approvedPlayers={approvedPlayers}
            matches={matches}
            adminSubTab={adminSubTab}
            setAdminSubTab={setAdminSubTab}
            adminPin={adminPin}
            setAdminPin={setAdminPin}
            savePlayerToDB={savePlayerToDB}
            deletePlayerFromDB={deletePlayerFromDB}
            saveMatchToDB={saveMatchToDB}
            deleteMatchFromDB={deleteMatchFromDB}
            saveAnnouncementToDB={saveAnnouncementToDB}
            setShowCreateMatchModal={setShowCreateMatchModal}
            setEditingPlayer={setEditingPlayer}
            handleCopyZaloMessage={handleCopyZaloMessage}
            showToast={showToast}
          />
        )}
      </main>

      {/* ==================================================================== */}
      {/* MODAL 1: XÁC THỰC MÃ PIN BẦU SÔ / BAN TỔ CHỨC                        */}
      {/* ==================================================================== */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-sm w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-amber-400 font-black">
                <Shield className="w-5 h-5" />
                <span>Cổng Quản Trị Bầu Sô</span>
              </div>
              <button
                onClick={() => setShowPinModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Nhập mã PIN điều hành để duyệt kèo, phê duyệt cầu thủ mới, chia
              đội, theo dõi thu tiền sân và chấm điểm sau trận (Mã mặc định ban
              đầu: <strong className="text-amber-300">5320</strong>).
            </p>
            <form onSubmit={handleVerifyPin} className="space-y-3">
              <input
                type="password"
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Nhập mã PIN Bầu Sô"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-center text-lg font-black tracking-widest text-white focus:outline-none focus:border-amber-400"
                autoFocus
              />
              {pinError && (
                <p className="text-xs text-rose-400 font-semibold">
                  {pinError}
                </p>
              )}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm transition"
              >
                Mở Khóa Quyền Bầu Sô
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 2: CHI TIẾT KÈO & ĐỘI HÌNH / MỜI BẠN / TIỀN SÂN                */}
      {/* ==================================================================== */}
      {selectedMatch && (
        <MatchDetailModal
          match={selectedMatch}
          players={players}
          approvedPlayers={approvedPlayers}
          currentPlayer={currentPlayer}
          isAdmin={isAdmin}
          onClose={() => setSelectedMatchId(null)}
          onToggleJoin={(chosenTeam) =>
            handleToggleJoinMatch(selectedMatch, currentPlayer?.id, chosenTeam)
          }
          onAutoBalance={() => handleAutoBalanceTeams(selectedMatch)}
          onCopyZalo={() => handleCopyZaloMessage(selectedMatch)}
          saveMatchToDB={saveMatchToDB}
          showToast={showToast}
        />
      )}

      {/* ==================================================================== */}
      {/* MODAL 3: TẠO KÈO ĐÁ BÓNG SÂN 5 MỚI (CÓ XÉT DUYỆT TỪ BẦU SÔ)          */}
      {/* ==================================================================== */}
      {showCreateMatchModal && (
        <CreateMatchModal
          isAdmin={isAdmin}
          creatorName={currentPlayer?.name || 'Thành viên'}
          onClose={() => setShowCreateMatchModal(false)}
          onSave={async (newMatch) => {
            await saveMatchToDB(newMatch);
            setShowCreateMatchModal(false);
            if (isAdmin) {
              showToast(
                'Bầu sô đã lên lịch kèo sân 5 và duyệt công khai ngay!'
              );
            } else {
              showToast(
                'Đã gửi yêu cầu tạo kèo! Chờ Bầu sô (Admin) xét duyệt để hiện công khai.'
              );
            }
          }}
        />
      )}

      {/* ==================================================================== */}
      {/* MODAL 4: ĐĂNG KÝ HỒ SƠ CẦU THỦ MỚI (HỌ TÊN, SĐT, ẢNH MẶT)            */}
      {/* ==================================================================== */}
      {showRegisterPlayerModal && (
        <RegisterPlayerModal
          isAdmin={isAdmin}
          onClose={() => setShowRegisterPlayerModal(false)}
          onSave={async (newPlayer) => {
            await savePlayerToDB(newPlayer);
            setShowRegisterPlayerModal(false);
            if (isAdmin) {
              showToast(`Đã thêm cầu thủ ${newPlayer.name} vào đội!`);
            } else {
              showToast(
                'Đã gửi hồ sơ ghi danh (Họ tên, SĐT, Ảnh mặt)! Chờ Bầu sô phê duyệt.'
              );
            }
          }}
        />
      )}

      {/* ==================================================================== */}
      {/* MODAL 5: CHỈNH SỬA HỒ SƠ & THỐNG KÊ THỰC TẾ (DÀNH CHO BẦU SÔ)        */}
      {/* ==================================================================== */}
      {editingPlayer && (
        <EditPlayerModal
          player={editingPlayer}
          onClose={() => setEditingPlayer(null)}
          onSave={async (updated) => {
            await savePlayerToDB(updated);
            setEditingPlayer(null);
            showToast(
              `Đã cập nhật hồ sơ & chỉ số thực tế của ${updated.name}!`
            );
          }}
        />
      )}

      {/* ==================================================================== */}
      {/* MODAL 6: XEM CHI TIẾT LÝ LỊCH CẦU THỦ                                */}
      {/* ==================================================================== */}
      {selectedPlayerDetail && (
        <PlayerDetailModal
          player={selectedPlayerDetail}
          onClose={() => setSelectedPlayerDetail(null)}
        />
      )}
    </div>
  );
}

// ============================================================================
// 6. SUB-COMPONENT: MODAL CHI TIẾT TRẬN ĐẤU (ĐỘI HÌNH TÙY Ý, MỜI BẠN, BẮT KÈO)
// ============================================================================
function MatchDetailModal({
  match,
  players,
  approvedPlayers,
  currentPlayer,
  isAdmin,
  onClose,
  onToggleJoin,
  onAutoBalance,
  onCopyZalo,
  saveMatchToDB,
  showToast,
}) {
  const [addPlayerId, setAddPlayerId] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestPos, setGuestPos] = useState('ALA');
  const [joinTeamChoice, setJoinTeamChoice] = useState('random');

  const regList = match.registeredIds || [
    ...(match.teamA || []),
    ...(match.teamB || []),
    ...(match.teamC || []),
    ...(match.teamD || []),
    ...(match.unassignedIds || []),
  ];
  const unassignedIds = match.unassignedIds || [];
  const guests = match.guests || [];
  const maxSlots = match.maxPlayers || 10;
  const mode = match.matchMode || 'internal';
  const isChallenge = mode === 'challenge';

  const totalJoined = regList.length + guests.length;
  const officialCount = Math.min(totalJoined, maxSlots);
  const waitlistIds = regList.slice(Math.max(0, maxSlots - guests.length));

  const ourTeamTotalFee =
    isChallenge && match.feeSplitRatio === '50/50'
      ? Math.ceil((match.totalPitchFee || 0) / 2)
      : match.totalPitchFee || 0;
  const feePerPerson = Math.ceil(ourTeamTotalFee / (officialCount || maxSlots));

  const paidMemberCount = regList
    .slice(0, maxSlots)
    .filter((id) => match.paidPlayers?.includes(id)).length;
  const paidGuestCount = guests.filter((g) => g.paid).length;
  const totalPaidHeads = paidMemberCount + paidGuestCount;

  const mapLink =
    match.mapUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${match.venue} ${match.address || 'TPHCM'}`
    )}`;

  const isJoined = currentPlayer && regList.includes(currentPlayer.id);

  // Mời bạn / dắt khách vãng lai đi cùng (+1 bạn)
  const handleAddGuest = async (e) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    if (match.isLocked && !isAdmin) {
      showToast('Kèo đã chốt sổ, liên hệ Bầu sô để thêm khách!', 'error');
      return;
    }

    const newGuest = {
      id: 'g_' + Date.now(),
      name: guestName.trim(),
      position: guestPos,
      invitedBy: currentPlayer?.id || 'p1',
      paid: false,
    };

    await saveMatchToDB({
      ...match,
      guests: [...guests, newGuest],
    });
    setGuestName('');
    showToast(`Đã thêm khách mời "${newGuest.name}" vào trận đấu!`);
  };

  // Chuyển cầu thủ sang đội khác hoặc về ô Chờ Xếp Team (Random)
  const handleMoveToTeam = async (playerId, targetTeamKey) => {
    if (!isAdmin && match.isLocked && playerId !== currentPlayer?.id) {
      showToast('Kèo đã chốt sổ, chỉ Bầu sô mới có thể đổi đội!', 'error');
      return;
    }
    const nextA = (match.teamA || []).filter((id) => id !== playerId);
    const nextB = (match.teamB || []).filter((id) => id !== playerId);
    const nextC = (match.teamC || []).filter((id) => id !== playerId);
    const nextD = (match.teamD || []).filter((id) => id !== playerId);
    const nextUnassigned = (match.unassignedIds || []).filter(
      (id) => id !== playerId
    );

    if (targetTeamKey === 'teamA') nextA.push(playerId);
    else if (targetTeamKey === 'teamB') nextB.push(playerId);
    else if (targetTeamKey === 'teamC') nextC.push(playerId);
    else if (targetTeamKey === 'teamD') nextD.push(playerId);
    else nextUnassigned.push(playerId);

    await saveMatchToDB({
      ...match,
      teamA: nextA,
      teamB: nextB,
      teamC: nextC,
      teamD: nextD,
      unassignedIds: nextUnassigned,
    });
  };

  // Đánh dấu đã đóng tiền sân
  const handleTogglePaid = async (playerId) => {
    const currentPaid = match.paidPlayers || [];
    const nextPaid = currentPaid.includes(playerId)
      ? currentPaid.filter((id) => id !== playerId)
      : [...currentPaid, playerId];
    await saveMatchToDB({ ...match, paidPlayers: nextPaid });
  };

  // Bầu sô thêm trực tiếp cầu thủ vào kèo
  const handleAdminAddPlayer = async () => {
    if (!addPlayerId || regList.includes(addPlayerId)) return;
    const newReg = [...regList, addPlayerId];
    const newA = [...(match.teamA || [])];
    const newB = [...(match.teamB || [])];
    const newC = [...(match.teamC || [])];
    const newD = [...(match.teamD || [])];

    if (newReg.length + guests.length <= maxSlots) {
      if (mode === 'challenge') {
        newA.push(addPlayerId);
      } else if (mode === 'tour3') {
        const minLen = Math.min(newA.length, newB.length, newC.length);
        if (newA.length === minLen) newA.push(addPlayerId);
        else if (newB.length === minLen) newB.push(addPlayerId);
        else newC.push(addPlayerId);
      } else if (mode === 'tour4') {
        const minLen = Math.min(
          newA.length,
          newB.length,
          newC.length,
          newD.length
        );
        if (newA.length === minLen) newA.push(addPlayerId);
        else if (newB.length === minLen) newB.push(addPlayerId);
        else if (newC.length === minLen) newC.push(addPlayerId);
        else newD.push(addPlayerId);
      } else if (newA.length <= newB.length) {
        newA.push(addPlayerId);
      } else {
        newB.push(addPlayerId);
      }
    }
    await saveMatchToDB({
      ...match,
      registeredIds: newReg,
      teamA: newA,
      teamB: newB,
      teamC: newC,
      teamD: newD,
    });
    setAddPlayerId('');
    showToast('Đã thêm cầu thủ vào danh sách trận đấu!');
  };

  // Loại cầu thủ khỏi kèo & đôn dự bị lên
  const handleRemovePlayer = async (playerId) => {
    const newReg = regList.filter((id) => id !== playerId);
    const newA = (match.teamA || []).filter((id) => id !== playerId);
    const newB = (match.teamB || []).filter((id) => id !== playerId);
    const newC = (match.teamC || []).filter((id) => id !== playerId);
    const newD = (match.teamD || []).filter((id) => id !== playerId);
    const newUnassigned = (match.unassignedIds || []).filter(
      (id) => id !== playerId
    );

    const officialAfter = newReg.slice(
      0,
      Math.max(1, maxSlots - guests.length)
    );
    officialAfter.forEach((id) => {
      const exists =
        newA.includes(id) ||
        newB.includes(id) ||
        newC.includes(id) ||
        newD.includes(id) ||
        newUnassigned.includes(id);
      if (!exists) {
        if (mode === 'challenge') newA.push(id);
        else newUnassigned.push(id);
      }
    });

    await saveMatchToDB({
      ...match,
      registeredIds: newReg,
      teamA: newA,
      teamB: newB,
      teamC: newC,
      teamD: newD,
      unassignedIds: newUnassigned,
    });
    showToast('Đã cập nhật danh sách & tự động đôn dự bị nếu có!');
  };

  // Copy lời mời rủ bạn qua Zalo
  const handleCopyInviteFriend = () => {
    const missing = Math.max(0, maxSlots - totalJoined);
    const inviteText = `🔥 RỦ ANH EM ĐI ĐÁ BÓNG SÂN 5!
⚽ Kèo: ${match.title}
⏰ Giờ đá: ${match.time} ngày ${match.date.split('-').reverse().join('/')}
🏟️ Sân: ${match.venue} (${match.address || 'TP.HCM'})
🗺️ Link Map: ${mapLink}
💰 Tiền sân dự kiến: ~${formatVND(feePerPerson)}/người
👉 Hiện đã có ${totalJoined}/${maxSlots} người${
      missing > 0 ? ` (còn thiếu ${missing} chân)` : ''
    }. Ai rảnh nhắn tên để mình điền slot vào app nhé!`;
    navigator.clipboard?.writeText(inviteText);
    showToast('Đã copy tin nhắn mời bạn đi đá! Dán gửi bạn bè ngay nhé.');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-4xl w-full p-5 sm:p-6 shadow-2xl my-auto max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <span
                className={`text-xs font-black px-2.5 py-0.5 rounded ${
                  isChallenge
                    ? 'bg-orange-500/20 text-orange-300'
                    : 'bg-[#00FF87]/15 text-[#00FF87]'
                }`}
              >
                {isChallenge
                  ? '⚔️ Team Riêng Đi Bắt Kèo'
                  : '⚽ Chia Đôi Nội Bộ'}{' '}
                • Tối đa {maxSlots} người
              </span>
              {match.district && (
                <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-purple-500/15 text-purple-300">
                  {match.district}
                </span>
              )}
              <span className="text-xs font-bold text-amber-400">
                {isChallenge
                  ? `Cưa ${match.feeSplitRatio || '50/50'} (${formatVND(
                      ourTeamTotalFee
                    )}) ~ ${formatVND(feePerPerson)}/người`
                  : `Tổng sân: ${formatVND(match.totalPitchFee)} (~${formatVND(
                      feePerPerson
                    )}/người)`}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              {match.title}
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-400 mt-1">
              <span>
                ⏰ {match.time} ngày {match.date.split('-').reverse().join('/')}
              </span>
              <span>•</span>
              <span>🏟️ {match.venue}</span>
              <a
                href={mapLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:underline"
              >
                (Xem Google Maps <ExternalLink className="w-3 h-3" />)
              </a>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Ghi chú & Thông tin chuyển khoản quỹ sân */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
            <span className="font-black text-slate-300 block mb-1">
              📌 GHI CHÚ & TRANG PHỤC:
            </span>
            <p className="text-slate-400">{match.jerseyRule}</p>
            {isChallenge && (
              <p className="text-orange-300 font-bold mt-1">
                🆚 Đối thủ: {match.opponentName || 'Chưa chốt'}{' '}
                {match.opponentContact ? `(${match.opponentContact})` : ''}
              </p>
            )}
            {match.note && <p className="text-slate-300 mt-1">{match.note}</p>}
          </div>
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
            <span className="font-black text-amber-400 block mb-1">
              💳 CHUYỂN KHOẢN TIỀN SÂN ({totalPaidHeads}/{officialCount} đã
              đóng):
            </span>
            <p className="text-slate-300 font-semibold">
              {match.bankInfo || 'Đóng trực tiếp trên sân'}
            </p>
          </div>
        </div>

        {/* Toolbar báo danh, chọn team, chia đội, mời bạn & Xuất Zalo */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            {match.status === 'upcoming' &&
              match.approvalStatus !== 'pending' && (
                <>
                  {!isJoined && !isChallenge && (
                    <select
                      value={joinTeamChoice}
                      onChange={(e) => setJoinTeamChoice(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-extrabold text-amber-300"
                    >
                      <option value="random">🎲 Chờ Xếp Team (Random)</option>
                      <option value="teamA">⚪ Chọn Team A</option>
                      <option value="teamB">⚫ Chọn Team B</option>
                      {(mode === 'tour3' || mode === 'tour4') && (
                        <option value="teamC">🟠 Chọn Team C</option>
                      )}
                      {mode === 'tour4' && (
                        <option value="teamD">🔵 Chọn Team D</option>
                      )}
                    </select>
                  )}
                  <button
                    onClick={() =>
                      onToggleJoin(isChallenge ? 'teamA' : joinTeamChoice)
                    }
                    className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition ${
                      isJoined
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : 'bg-[#00FF87] text-slate-950'
                    }`}
                  >
                    {isJoined ? (
                      <>
                        <X className="w-4 h-4" /> Rút Khỏi Kèo
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" /> Đăng Ký Đá
                      </>
                    )}
                  </button>
                </>
              )}
            {!isChallenge && (
              <button
                onClick={onAutoBalance}
                className="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 text-xs font-extrabold flex items-center gap-1.5 transition"
              >
                <Shuffle className="w-4 h-4" />
                Chia Cân Bằng Đội
              </button>
            )}
            <button
              onClick={handleCopyInviteFriend}
              className="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-extrabold flex items-center gap-1.5 transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Copy Lời Mời Bạn
            </button>
          </div>

          <button
            onClick={onCopyZalo}
            className="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-[#00FF87] border border-[#00FF87]/40 text-xs font-extrabold flex items-center gap-1.5 transition"
          >
            <Copy className="w-4 h-4" />
            Copy Chốt Sổ Zalo
          </button>
        </div>

        {/* KHUNG MỜI BẠN / DẮT KHÁCH VÃNG LAI (+1 BẠN ĐI CÙNG) */}
        {match.status === 'upcoming' && (
          <form
            onSubmit={handleAddGuest}
            className="mt-3 p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
          >
            <div className="flex items-center gap-1.5 text-xs font-black text-amber-400 shrink-0">
              <UserPlus className="w-4 h-4" />
              <span>Mời Bạn / +1 Khách:</span>
            </div>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder={`VD: Hùng (Bạn ${
                currentPlayer?.name.split(' ').pop() || 'tôi'
              })...`}
              className="flex-1 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:border-[#00FF87] focus:outline-none"
            />
            <select
              value={guestPos}
              onChange={(e) => setGuestPos(e.target.value)}
              className="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200"
            >
              <option value="GK">GK</option>
              <option value="FIXO">FIXO</option>
              <option value="ALA">ALA</option>
              <option value="PIVO">PIVO</option>
            </select>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shrink-0"
            >
              + Thêm Bạn Vào Kèo
            </button>
          </form>
        )}

        {/* Admin Thêm Thành Viên Hội Nhanh */}
        {isAdmin && match.status === 'upcoming' && (
          <div className="mt-2.5 flex items-center gap-2 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/30">
            <select
              value={addPlayerId}
              onChange={(e) => setAddPlayerId(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
            >
              <option value="">
                -- Bầu sô thêm nhanh thành viên hội vào kèo --
              </option>
              {approvedPlayers
                .filter((p) => !regList.includes(p.id))
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({normalizePosition(p.position)} - Rating{' '}
                    {p.rating})
                  </option>
                ))}
            </select>
            <button
              onClick={handleAdminAddPlayer}
              className="px-4 py-2 rounded-lg bg-amber-400 text-slate-950 font-black text-xs shrink-0"
            >
              + Thêm Hội Viên
            </button>
          </div>
        )}

        {/* HIỂN THỊ ĐỘI HÌNH THEO CHẾ ĐỘ TRẬN ĐẤU */}
        {isChallenge ? (
          /* CHẾ ĐỘ 1: TEAM RIÊNG ĐI BẮT KÈO ĐỐI THỦ (1 ĐỘI CHUNG + DỰ BỊ XOAY TUA) */
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 bg-slate-950/80 rounded-2xl border border-[#00FF87]/30 p-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-3">
                <h4 className="font-black text-[#00FF87] text-sm flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  ĐỘI HÌNH TEAM MÌNH RA SÂN ({totalJoined}/{maxSlots} người -
                  xoay tua 5v5)
                </h4>
                <span className="text-[11px] text-slate-400">
                  5 đá chính + {Math.max(0, totalJoined - 5)} dự bị thay người
                </span>
              </div>

              <div className="space-y-2">
                {regList.slice(0, maxSlots).map((pid, idx) => {
                  const p = players.find((item) => item.id === pid);
                  if (!p) return null;
                  const isPaid = match.paidPlayers?.includes(pid);
                  return (
                    <div
                      key={pid}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800/90"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold text-slate-500 w-4">
                          {idx + 1}.
                        </span>
                        <div
                          className={`w-8 h-8 rounded-lg bg-gradient-to-br ${p.avatarBg} flex items-center justify-center text-xs font-black text-white overflow-hidden`}
                        >
                          {p.avatarUrl ? (
                            <img
                              src={p.avatarUrl}
                              alt={p.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            p.number
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white flex items-center gap-1.5">
                            {p.name}
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-[#00FF87]">
                              {normalizePosition(p.position)}
                            </span>
                            {idx >= 5 && (
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300">
                                Dự bị xoay tua
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            Rating {p.rating} • Uy tín {p.attendanceScore}%
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => isAdmin && handleTogglePaid(pid)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-extrabold border ${
                            isPaid
                              ? 'bg-[#00FF87]/15 text-[#00FF87] border-[#00FF87]/40'
                              : 'bg-slate-800 text-slate-400 border-slate-700'
                          }`}
                        >
                          {isPaid ? 'Đã đóng' : 'Chưa đóng'}
                        </button>
                        {isAdmin && (
                          <button
                            onClick={() => handleRemovePlayer(pid)}
                            className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cột thông tin Đội Đối Thủ Bắt Kèo */}
            <div className="bg-orange-950/20 rounded-2xl border border-orange-500/30 p-4 flex flex-col justify-between">
              <div>
                <h4 className="font-black text-orange-300 text-sm border-b border-orange-500/20 pb-2.5 mb-3">
                  ⚔️ ĐỘI ĐỐI THỦ BẮT KÈO
                </h4>
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-slate-400 block">
                      Tên đội bóng đối thủ:
                    </span>
                    <strong className="text-white text-base">
                      {match.opponentName || 'Đang tìm đối bắt kèo'}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">
                      Liên hệ Bầu sô đội bạn:
                    </span>
                    <strong className="text-orange-300">
                      {match.opponentContact || 'Chưa có SĐT'}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">
                      Tỷ lệ chia tiền sân:
                    </span>
                    <strong className="text-amber-400">
                      {match.feeSplitRatio || '50/50'} (Cưa đôi tiền sân)
                    </strong>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 rounded-xl bg-slate-950/70 text-[11px] text-slate-400">
                💡 Mẹo: Team sân 5 đi bắt kèo nên mang 7–8 anh em để thay người
                xoay tua giữ thể lực suốt 90 phút!
              </div>
            </div>
          </div>
        ) : (
          /* CHẾ ĐỘ 2, 3, 4 ĐỘI (CHIA ĐÔI NỘI BỘ / 3 TEAM XOAY TOUR / 4 TEAM XOAY THUA VÀO) */
          <div className="mt-5 space-y-4">
            {/* Ô DANH SÁCH CHỜ XẾP TEAM (RANDOM) */}
            <div className="bg-slate-950/90 rounded-2xl border border-amber-500/35 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5 mb-3">
                <h4 className="font-black text-amber-300 text-sm flex items-center gap-2">
                  🎲 DANH SÁCH CHỜ XẾP TEAM / RANDOM ({unassignedIds.length}{' '}
                  người)
                </h4>
                <span className="text-[11px] text-slate-400">
                  Cầu thủ chưa chọn đội sẽ đứng đây chờ Bầu sô bấm Chia Cân Bằng
                  hoặc tự bấm chọn đội bên cạnh
                </span>
              </div>

              {unassignedIds.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-2">
                  Hiện không có cầu thủ nào ở danh sách chờ xếp team.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {unassignedIds.map((pid, idx) => {
                    const p = players.find((item) => item.id === pid);
                    if (!p) return null;
                    const targets = [
                      { key: 'teamA', short: 'A' },
                      { key: 'teamB', short: 'B' },
                      ...(mode === 'tour3' || mode === 'tour4'
                        ? [{ key: 'teamC', short: 'C' }]
                        : []),
                      ...(mode === 'tour4'
                        ? [{ key: 'teamD', short: 'D' }]
                        : []),
                    ];
                    return (
                      <div
                        key={pid}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-amber-400">
                            {idx + 1}.
                          </span>
                          <div>
                            <div className="text-xs sm:text-sm font-bold text-white">
                              {p.name}{' '}
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-[#00FF87]">
                                {normalizePosition(p.position)}
                              </span>
                            </div>
                            <div className="text-[10px] text-slate-400">
                              Rating {p.rating}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          {targets.map((t) => (
                            <button
                              key={t.key}
                              onClick={() => handleMoveToTeam(pid, t.key)}
                              className="px-2 py-1 rounded bg-slate-800 hover:bg-[#00FF87] hover:text-slate-950 text-slate-200 text-[10px] font-black transition"
                            >
                              Vào {t.short}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {mode === 'tour3' && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 flex items-center justify-between">
                <span>
                  🔄 <strong>Luật 3 Team Đá Xoay Tour:</strong> Đá vòng tròn
                  tính điểm (mỗi hiệp 7–10 phút hoặc 2 bàn thắng, đội thắng ở
                  lại tối đa 2 trận liên tiếp).
                </span>
              </div>
            )}
            {mode === 'tour4' && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-200 flex items-center justify-between">
                <span>
                  🔥 <strong>Luật 4 Team Xoay Thua Vào:</strong> 2 đội đá trên
                  sân, đội thua ra nghỉ để đội tiếp theo vào sân ngay (7 phút
                  hoặc 2 bàn).
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  key: 'teamA',
                  label: 'TEAM A • ÁO TRẮNG',
                  dot: 'bg-white',
                  titleColor: 'text-white',
                  ids: match.teamA || [],
                },
                {
                  key: 'teamB',
                  label: 'TEAM B • ÁO ĐEN/TỐI',
                  dot: 'bg-slate-600 border border-slate-400',
                  titleColor: 'text-[#00FF87]',
                  ids: match.teamB || [],
                },
                ...(mode === 'tour3' || mode === 'tour4'
                  ? [
                      {
                        key: 'teamC',
                        label: 'TEAM C • ÁO BIB CAM',
                        dot: 'bg-amber-400',
                        titleColor: 'text-amber-300',
                        ids: match.teamC || [],
                      },
                    ]
                  : []),
                ...(mode === 'tour4'
                  ? [
                      {
                        key: 'teamD',
                        label: 'TEAM D • ÁO BIB XANH',
                        dot: 'bg-sky-400',
                        titleColor: 'text-sky-300',
                        ids: match.teamD || [],
                      },
                    ]
                  : []),
              ].map((teamCol) => {
                const availableTargets = [
                  { key: 'teamA', short: 'A' },
                  { key: 'teamB', short: 'B' },
                  ...(mode === 'tour3' || mode === 'tour4'
                    ? [{ key: 'teamC', short: 'C' }]
                    : []),
                  ...(mode === 'tour4' ? [{ key: 'teamD', short: 'D' }] : []),
                ].filter((t) => t.key !== teamCol.key);

                return (
                  <div
                    key={teamCol.key}
                    className="bg-slate-950/80 rounded-2xl border border-slate-800 p-4"
                  >
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-3.5 h-3.5 rounded-full inline-block shadow ${teamCol.dot}`}
                        />
                        <h4
                          className={`font-black text-sm ${teamCol.titleColor}`}
                        >
                          {teamCol.label} ({teamCol.ids.length} người)
                        </h4>
                      </div>
                      <span className="text-[11px] font-bold text-slate-400">
                        TB Rating:{' '}
                        {teamCol.ids.length > 0
                          ? (
                              teamCol.ids.reduce(
                                (acc, id) =>
                                  acc +
                                  (players.find((p) => p.id === id)?.rating ||
                                    7.5),
                                0
                              ) / teamCol.ids.length
                            ).toFixed(1)
                          : '0.0'}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {teamCol.ids.map((pid, idx) => {
                        const p = players.find((item) => item.id === pid);
                        if (!p) return null;
                        const isPaid = match.paidPlayers?.includes(pid);
                        return (
                          <div
                            key={pid}
                            className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800/90"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="text-xs font-bold text-slate-500 w-4">
                                {idx + 1}.
                              </span>
                              <div
                                className={`w-8 h-8 rounded-lg bg-gradient-to-br ${p.avatarBg} flex items-center justify-center text-xs font-black text-white overflow-hidden`}
                              >
                                {p.avatarUrl ? (
                                  <img
                                    src={p.avatarUrl}
                                    alt={p.name}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  p.number
                                )}
                              </div>
                              <div>
                                <div className="text-sm font-bold text-white flex items-center gap-1.5">
                                  {p.name}
                                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-[#00FF87]">
                                    {normalizePosition(p.position)}
                                  </span>
                                  {idx >= 5 && (
                                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300">
                                      Dự bị
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-slate-400">
                                  Rating {p.rating} • Uy tín {p.attendanceScore}
                                  %
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => isAdmin && handleTogglePaid(pid)}
                                className={`px-2 py-1 rounded-lg text-[10px] font-extrabold border ${
                                  isPaid
                                    ? 'bg-[#00FF87]/15 text-[#00FF87] border-[#00FF87]/40'
                                    : 'bg-slate-800 text-slate-400 border-slate-700'
                                }`}
                              >
                                {isPaid ? 'Đã đóng' : 'Chưa đóng'}
                              </button>

                              <button
                                onClick={() => handleMoveToTeam(pid, 'random')}
                                title="Đưa về danh sách Chờ xếp team (Random)"
                                className="px-1.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/30 text-amber-300 text-[10px] font-black"
                              >
                                🎲
                              </button>

                              {availableTargets.map((target) => (
                                <button
                                  key={target.key}
                                  onClick={() =>
                                    handleMoveToTeam(pid, target.key)
                                  }
                                  title={`Chuyển sang Team ${target.short}`}
                                  className="px-1.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-black"
                                >
                                  →{target.short}
                                </button>
                              ))}

                              {isAdmin && (
                                <button
                                  onClick={() => handleRemovePlayer(pid)}
                                  className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-400"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                      {teamCol.ids.length === 0 && (
                        <p className="text-xs text-slate-500 text-center py-4">
                          Chưa có cầu thủ ở {teamCol.label}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* DANH SÁCH CHỜ SLOT (NẾU VƯỢT QUÁ TỔNG SỐ SLOT ĐÃ ĐẶT) */}
        {waitlistIds.length > 0 && (
          <div className="mt-4 bg-slate-950 border border-slate-800 rounded-2xl p-4">
            <h4 className="text-xs font-black uppercase text-slate-300 mb-2">
              ⏳ Danh Sách Chờ / Dự Bị Ngoài Slot ({waitlistIds.length} người)
            </h4>
            <div className="flex flex-wrap gap-2">
              {waitlistIds.map((pid, idx) => {
                const p = players.find((item) => item.id === pid);
                if (!p) return null;
                return (
                  <div
                    key={pid}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs"
                  >
                    <span className="font-black text-amber-400">
                      #{idx + 1}
                    </span>
                    <span className="font-bold text-white">{p.name}</span>
                    <span className="text-slate-400">
                      ({normalizePosition(p.position)})
                    </span>
                    {isAdmin && (
                      <button
                        onClick={() => handleRemovePlayer(pid)}
                        className="text-rose-400 hover:text-rose-300 ml-1"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 7. SUB-COMPONENT: MODAL TẠO KÈO SÂN 5 (4 THỂ THỨC & XÉT DUYỆT BẦU SÔ)
// ============================================================================
function CreateMatchModal({ isAdmin, creatorName, onClose, onSave }) {
  const defaultVenue =
    HCMC_5V5_VENUES.find((v) => v.id === 'td_q9_499') || HCMC_5V5_VENUES[0];

  const [matchMode, setMatchMode] = useState('internal'); // 'internal' | 'challenge' | 'tour3' | 'tour4'
  const [opponentName, setOpponentName] = useState('');
  const [opponentContact, setOpponentContact] = useState('');
  const [feeSplitRatio, setFeeSplitRatio] = useState('50/50');

  const [selectedDistrict, setSelectedDistrict] = useState('Thủ Đức - Quận 9');
  const [selectedVenueId, setSelectedVenueId] = useState(defaultVenue.id);

  const [title, setTitle] = useState(
    'Kèo Sân 5 Tối Thứ 5 - Anh Em Quận 9 & Thủ Đức'
  );
  const [date, setDate] = useState('2026-12-10');
  const [time, setTime] = useState('19:30');
  const [duration, setDuration] = useState(90);
  const [venue, setVenue] = useState(defaultVenue.name);
  const [district, setDistrict] = useState(defaultVenue.district);
  const [address, setAddress] = useState(defaultVenue.address);
  const [mapUrl, setMapUrl] = useState(defaultVenue.mapUrl);
  const [maxPlayers, setMaxPlayers] = useState(12);
  const [totalPitchFee, setTotalPitchFee] = useState(defaultVenue.priceRange);
  const [jerseyRule, setJerseyRule] = useState(
    'Đội A mặc Áo Trắng/Sáng • Đội B mặc Áo Đen/Tối'
  );
  const [bankInfo, setBankInfo] = useState(
    'MB Bank - 0901234567 - NGUYEN HOANG NAM'
  );
  const [note, setNote] = useState(
    'Kèo sân 5 có dự bị xoay tua - Anh em có mặt trước 15p khởi động, có thể mời thêm bạn đi cùng!'
  );

  const filteredVenues = useMemo(() => {
    if (selectedDistrict === 'Tất cả') return HCMC_5V5_VENUES;
    return HCMC_5V5_VENUES.filter((v) => v.district === selectedDistrict);
  }, [selectedDistrict]);

  const handleModeChange = (mode) => {
    setMatchMode(mode);
    if (mode === 'challenge') {
      setMaxPlayers(8);
      setTitle('Lập Team Đi Bắt Kèo Sân 5 - Anh Em Thủ Đức');
      setJerseyRule('Team mình mặc Áo Đỏ/Tối • Đội đối thủ mặc Áo Sáng');
      setNote(
        'Team mình lập đội đi bắt kèo giao hữu sân 5 (tuyển 7-8 anh em thay người xoay tua). Tiền sân cưa đôi!'
      );
    } else if (mode === 'tour3') {
      setMaxPlayers(15);
      setDuration(120);
      setTotalPitchFee(600000);
      setTitle('Kèo 3 Team Đá Xoay Tour Sân 5 (7 Phút / 2 Bàn Nghỉ)');
      setJerseyRule('Team A: Áo Trắng • Team B: Áo Đen • Team C: Áo Bib Cam');
      setNote(
        'Chia 3 team 5 người đá xoay vòng liên tục 2 tiếng (2 bàn hoặc 7 phút đổi đội, đội thắng ở lại tối đa 2 trận).'
      );
    } else if (mode === 'tour4') {
      setMaxPlayers(20);
      setDuration(120);
      setTotalPitchFee(650000);
      setTitle('Đại Chiến 4 Team Xoay Thua Vào Sân 5');
      setJerseyRule(
        'Team A: Trắng • Team B: Đen • Team C: Bib Cam • Team D: Bib Xanh'
      );
      setNote(
        'Chia 4 team đá xoay thua vào (2 đội đá, đội thua ra đội ngoài vào ngay, 7 phút hoặc 2 bàn).'
      );
    } else {
      setMaxPlayers(12);
      setDuration(90);
      setTitle('Kèo Sân 5 Tối Thứ 5 - Chia Đôi Nội Bộ');
      setJerseyRule('Đội A mặc Áo Trắng/Sáng • Đội B mặc Áo Đen/Tối');
      setNote(
        'Kèo sân 5 chia đôi nội bộ (có dự bị thay người), anh em có mặt trước 15p khởi động!'
      );
    }
  };

  const handleSelectVenueFromLibrary = (vid) => {
    setSelectedVenueId(vid);
    if (vid === 'custom') {
      setVenue('');
      setAddress('');
      setMapUrl('');
      return;
    }
    const found = HCMC_5V5_VENUES.find((v) => v.id === vid);
    if (found) {
      setVenue(found.name);
      setDistrict(found.district);
      setAddress(found.address);
      setMapUrl(found.mapUrl);
      setTotalPitchFee(found.priceRange);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalMapUrl =
      mapUrl ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${venue} ${address || 'TPHCM'}`
      )}`;

    onSave({
      id: 'm_' + Date.now(),
      title,
      matchMode,
      approvalStatus: isAdmin ? 'approved' : 'pending',
      createdBy: creatorName,
      opponentName: matchMode === 'challenge' ? opponentName : '',
      opponentContact: matchMode === 'challenge' ? opponentContact : '',
      feeSplitRatio: matchMode === 'challenge' ? feeSplitRatio : '50/50',
      date,
      time,
      duration: Number(duration),
      venue,
      district,
      address,
      mapUrl: finalMapUrl,
      format: '5v5',
      maxPlayers: Math.max(5, Number(maxPlayers) || 10),
      totalPitchFee: Number(totalPitchFee),
      jerseyRule,
      bankInfo,
      note,
      status: 'upcoming',
      isPinned: false,
      isLocked: false,
      registeredIds: [],
      guests: [],
      teamA: [],
      teamB: [],
      teamC: [],
      teamD: [],
      paidPlayers: [],
      scoreA: 0,
      scoreB: 0,
      mvpId: '',
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-6 shadow-2xl my-auto max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#00FF87]" />
            Lên Lịch Kèo Sân 5 Mới
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          {/* Chọn 4 Thể Thức Thi Đấu Sân 5 */}
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1.5">
              Chọn thể thức thi đấu:
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleModeChange('internal')}
                className={`p-2.5 rounded-xl border text-left transition ${
                  matchMode === 'internal'
                    ? 'bg-[#00FF87]/15 border-[#00FF87] text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <div className="font-black text-xs text-[#00FF87]">
                  ⚽ Chia Đôi Nội Bộ (2 Team)
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Áo Sáng vs Áo Tối (10–14 người)
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleModeChange('challenge')}
                className={`p-2.5 rounded-xl border text-left transition ${
                  matchMode === 'challenge'
                    ? 'bg-orange-500/20 border-orange-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <div className="font-black text-xs text-orange-300">
                  ⚔️ Team Đi Bắt Kèo
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  1 team hội mình đi giao hữu đối ngoài
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleModeChange('tour3')}
                className={`p-2.5 rounded-xl border text-left transition ${
                  matchMode === 'tour3'
                    ? 'bg-amber-500/20 border-amber-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <div className="font-black text-xs text-amber-300">
                  🔄 3 Team Đá Xoay Tour
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Chia 3 đội đá vòng tròn (15–18 người)
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleModeChange('tour4')}
                className={`p-2.5 rounded-xl border text-left transition ${
                  matchMode === 'tour4'
                    ? 'bg-rose-500/20 border-rose-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <div className="font-black text-xs text-rose-300">
                  🔥 4 Team Xoay Thua Vào
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Chia 4 đội thua ra đội ngoài vào (20+ người)
                </div>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">
              Tên kèo sân 5 *
            </label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-[#00FF87] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Ngày đá *
              </label>
              <input
                required
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Giờ bóng lăn *
              </label>
              <input
                required
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Thời lượng (phút)
              </label>
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Tên sân bóng (có thể ghi số sân) *
              </label>
              <input
                required
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Địa chỉ cụ thể
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
          </div>

          {/* Tùy chọn số lượng cầu thủ (Từ 5 người trở lên tùy ý để có dự bị) */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between flex-wrap gap-1">
              <label className="text-xs font-bold text-slate-300">
                Số lượng cầu thủ tham gia (Tùy ý 5+ người):
              </label>
              <div className="flex items-center gap-1">
                {[5, 8, 10, 12, 15, 20].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setMaxPlayers(num)}
                    className={`px-2 py-1 rounded text-[11px] font-black transition ${
                      Number(maxPlayers) === num
                        ? 'bg-[#00FF87] text-slate-950'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">
                  Hoặc nhập số slot tùy ý (≥ 5)
                </label>
                <input
                  type="number"
                  min={5}
                  max={30}
                  value={maxPlayers}
                  onChange={(e) => setMaxPlayers(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-[#00FF87] font-black"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">
                  Tổng tiền sân 5 (VNĐ)
                </label>
                <input
                  type="number"
                  step={10000}
                  value={totalPitchFee}
                  onChange={(e) => setTotalPitchFee(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-amber-400 font-bold"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">
              Quy định màu áo
            </label>
            <input
              type="text"
              value={jerseyRule}
              onChange={(e) => setJerseyRule(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">
              Thông tin STK chuyển khoản tiền sân
            </label>
            <input
              type="text"
              value={bankInfo}
              onChange={(e) => setBankInfo(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">
              Lưu ý của người tổ chức
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
            />
          </div>

          {!isAdmin && (
            <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/40 text-xs text-amber-200">
              🛡️ <strong>Lưu ý xét duyệt:</strong> Kèo do thành viên tạo sẽ được
              gửi đến <strong>Bầu Sô / Quản Lý App</strong> kiểm duyệt trước khi
              hiển thị công khai cho mọi người báo danh.
            </div>
          )}

          <div className="pt-2 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#00FF87] hover:bg-emerald-400 text-slate-950 font-black"
            >
              {isAdmin ? 'Đăng Kèo Công Khai' : 'Gửi Kèo Chờ Bầu Sô Duyệt'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 8. SUB-COMPONENT: MODAL ĐĂNG KÝ HỒ SƠ CẦU THỦ MỚI (BẮT BUỘC HỌ TÊN, SĐT, ẢNH MẶT)
// ============================================================================
function RegisterPlayerModal({ isAdmin, onClose, onSave }) {
  const [name, setName] = useState('');
  const [nickname, setNickname] = useState('');
  const [number, setNumber] = useState(17);
  const [position, setPosition] = useState('ALA');
  const [foot, setFoot] = useState('Phải');
  const [height, setHeight] = useState('1m75');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('TP. Thủ Đức / Quận 9');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [photoError, setPhotoError] = useState('');

  // Nén ảnh khuôn mặt tải lên (240x240 JPEG) để hiển thị sắc nét và lưu nhẹ nhàng
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError('');

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 240;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        // Cắt vuông chính giữa khuôn mặt (Center Crop)
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.8);
        setAvatarUrl(compressedDataUrl);
      };
      img.src = event.target?.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!avatarUrl) {
      setPhotoError(
        'Vui lòng chụp hoặc tải lên 1 ảnh khuôn mặt thật để Bầu sô & anh em nhận diện trên sân!'
      );
      return;
    }

    const gradients = [
      'from-emerald-500 to-teal-700',
      'from-sky-500 to-blue-700',
      'from-amber-500 to-orange-700',
      'from-purple-500 to-indigo-700',
      'from-rose-500 to-red-700',
    ];
    const randomBg = gradients[Math.floor(Math.random() * gradients.length)];

    onSave({
      id: 'p_' + Date.now(),
      name: name.trim(),
      nickname: nickname.trim() || name.trim().split(' ').pop(),
      number: Number(number),
      position,
      foot,
      height,
      phone: phone.trim(),
      area: area.trim() || 'TP. Thủ Đức',
      avatarUrl,
      status: isAdmin ? 'approved' : 'pending',
      matches: 0,
      wins: 0,
      goals: 0,
      assists: 0,
      rating: 7.5,
      attendanceScore: 100,
      mvp: 0,
      avatarBg: randomBg,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl my-auto max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-[#00FF87]" />
            Ghi Danh Cầu Thủ Vào App
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          {/* Khu vực tải / chụp ảnh khuôn mặt bắt buộc */}
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-slate-900 border-2 border-dashed border-[#00FF87]/50 flex items-center justify-center overflow-hidden shrink-0">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Ảnh mặt cầu thủ"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-2xl">🤳</span>
              )}
            </div>
            <div className="flex-1">
              <label className="block text-xs font-black text-[#00FF87] mb-1">
                Ảnh khuôn mặt thật (Bắt buộc) *
              </label>
              <p className="text-[11px] text-slate-400 mb-2">
                Chụp selfie hoặc chọn ảnh rõ mặt để làm thẻ cầu thủ & nhận diện
                khi ra sân.
              </p>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00FF87] hover:bg-emerald-400 text-slate-950 text-xs font-black cursor-pointer transition">
                📸 {avatarUrl ? 'Đổi Ảnh Khác' : 'Chụp / Chọn Ảnh Mặt'}
                <input
                  type="file"
                  accept="image/*"
                  capture="user"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {photoError && (
            <p className="text-xs font-bold text-rose-400 bg-rose-500/10 border border-rose-500/30 px-3 py-2 rounded-xl">
              ⚠️ {photoError}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Họ và Tên thật *
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="VD: Nguyễn Văn Hùng"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Số điện thoại / Zalo *
              </label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="090x.xxx.xxx"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Biệt danh trên sân
              </label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder='VD: Hùng "Gà"'
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Số áo ưa thích
              </label>
              <input
                type="number"
                min={1}
                max={99}
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Vị trí sân 5
              </label>
              <select
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                className="w-full px-2.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              >
                <option value="GK">Thủ môn (GK)</option>
                <option value="FIXO">Thòng / Hậu vệ (FIXO)</option>
                <option value="ALA">Chạy cánh (ALA)</option>
                <option value="PIVO">Tiền đạo cắm (PIVO)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Chân thuận
              </label>
              <select
                value={foot}
                onChange={(e) => setFoot(e.target.value)}
                className="w-full px-2.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              >
                <option value="Phải">Chân Phải</option>
                <option value="Trái">Chân Trái</option>
                <option value="Hai chân">Hai chân</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Chiều cao
              </label>
              <input
                type="text"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="1m75"
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">
              Khu vực hay đá
            </label>
            <input
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="VD: TP. Thủ Đức / Quận 9"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
            />
          </div>

          {!isAdmin && (
            <p className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 p-2.5 rounded-xl">
              ℹ️ Hồ sơ (Họ tên, SĐT, Ảnh mặt) của bạn sẽ được gửi tới Bầu sô để
              phê duyệt trước khi hiển thị công khai trong danh sách hội.
            </p>
          )}

          <div className="pt-2 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#00FF87] hover:bg-emerald-400 text-slate-950 font-black"
            >
              {isAdmin ? 'Thêm Thành Viên' : 'Gửi Ghi Danh'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 9. SUB-COMPONENT: MODAL CHỈNH SỬA HỒ SƠ & CHỈ SỐ THỰC TẾ (ADMIN)
// ============================================================================
function EditPlayerModal({ player, onClose, onSave }) {
  const [form, setForm] = useState({
    ...player,
    position: normalizePosition(player.position),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      number: Number(form.number),
      matches: Number(form.matches),
      wins: Number(form.wins),
      goals: Number(form.goals),
      assists: Number(form.assists),
      rating: Number(form.rating),
      attendanceScore: Math.min(100, Math.max(0, Number(form.attendanceScore))),
      mvp: Number(form.mvp),
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl my-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <h2 className="text-lg font-black text-amber-400 flex items-center gap-2">
            <Edit3 className="w-5 h-5" />
            Cập Nhật Hồ Sơ & Thống Kê Thực Tế
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-sm">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Họ tên
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Biệt danh
              </label>
              <input
                type="text"
                value={form.nickname}
                onChange={(e) => setForm({ ...form, nickname: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Vị trí sân 5
              </label>
              <select
                value={form.position}
                onChange={(e) => setForm({ ...form, position: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
              >
                <option value="GK">GK (Thủ môn)</option>
                <option value="FIXO">FIXO (Thòng)</option>
                <option value="ALA">ALA (Cánh)</option>
                <option value="PIVO">PIVO (Cắm)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Số áo
              </label>
              <input
                type="number"
                value={form.number}
                onChange={(e) => setForm({ ...form, number: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Rating TB (1-10)
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="10"
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-amber-400 font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Tổng trận đá
              </label>
              <input
                type="number"
                value={form.matches}
                onChange={(e) => setForm({ ...form, matches: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Số trận thắng
              </label>
              <input
                type="number"
                value={form.wins}
                onChange={(e) => setForm({ ...form, wins: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Uy tín giờ (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={form.attendanceScore}
                onChange={(e) =>
                  setForm({ ...form, attendanceScore: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-[#00FF87] font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Bàn thắng
              </label>
              <input
                type="number"
                value={form.goals}
                onChange={(e) => setForm({ ...form, goals: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Kiến tạo
              </label>
              <input
                type="number"
                value={form.assists}
                onChange={(e) => setForm({ ...form, assists: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Danh hiệu MVP
              </label>
              <input
                type="number"
                value={form.mvp}
                onChange={(e) => setForm({ ...form, mvp: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
          </div>

          <div className="pt-3 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black"
            >
              Lưu Thay Đổi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 10. SUB-COMPONENT: MODAL XEM LÝ LỊCH CHI TIẾT CẦU THỦ
// ============================================================================
function PlayerDetailModal({ player, onClose }) {
  const tier = getPlayerTier(player);
  const winRate =
    player.matches > 0 ? Math.round((player.wins / player.matches) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-4">
          <div
            className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${player.avatarBg} flex items-center justify-center text-3xl font-black text-white shadow-xl overflow-hidden shrink-0`}
          >
            {player.avatarUrl ? (
              <img
                src={player.avatarUrl}
                alt={player.name}
                className="w-full h-full object-cover"
              />
            ) : (
              player.number
            )}
          </div>
          <div>
            <span
              className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${tier.badgeColor}`}
            >
              {tier.label}
            </span>
            <h2 className="text-2xl font-black text-white mt-1">
              {player.name}
            </h2>
            <p className="text-sm text-slate-400">{player.nickname}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 text-xs bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
          <div>
            <span className="text-slate-500 block">Vị trí sân 5</span>
            <strong className="text-[#00FF87] text-sm">
              {POSITIONS[normalizePosition(player.position)]?.label} (
              {normalizePosition(player.position)})
            </strong>
          </div>
          <div>
            <span className="text-slate-500 block">Chân thuận / Chiều cao</span>
            <strong className="text-white text-sm">
              Chân {player.foot} • {player.height || '1m75'}
            </strong>
          </div>
          <div>
            <span className="text-slate-500 block">Khu vực hay đá</span>
            <strong className="text-slate-200">
              {player.area || 'TP.HCM'}
            </strong>
          </div>
          <div>
            <span className="text-slate-500 block">Liên hệ / Zalo</span>
            <strong className="text-sky-400 flex items-center gap-1">
              <Phone className="w-3 h-3" />{' '}
              {player.phone || 'Thành viên nội bộ'}
            </strong>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
          <div className="bg-slate-800/70 p-3 rounded-xl">
            <div className="text-xl font-black text-white">
              {player.matches}
            </div>
            <div className="text-[10px] uppercase text-slate-400 font-bold">
              Số Trận Đá
            </div>
          </div>
          <div className="bg-slate-800/70 p-3 rounded-xl">
            <div className="text-xl font-black text-[#00FF87]">
              {player.goals}
            </div>
            <div className="text-[10px] uppercase text-slate-400 font-bold">
              Bàn Thắng
            </div>
          </div>
          <div className="bg-slate-800/70 p-3 rounded-xl">
            <div className="text-xl font-black text-sky-400">
              {player.assists}
            </div>
            <div className="text-[10px] uppercase text-slate-400 font-bold">
              Kiến Tạo
            </div>
          </div>
          <div className="bg-slate-800/70 p-3 rounded-xl">
            <div className="text-xl font-black text-amber-400">
              {Number(player.rating).toFixed(1)}
            </div>
            <div className="text-[10px] uppercase text-slate-400 font-bold">
              Rating TB
            </div>
          </div>
          <div className="bg-slate-800/70 p-3 rounded-xl">
            <div className="text-xl font-black text-emerald-300">
              {player.attendanceScore}%
            </div>
            <div className="text-[10px] uppercase text-slate-400 font-bold">
              Uy Tín Giờ
            </div>
          </div>
          <div className="bg-slate-800/70 p-3 rounded-xl">
            <div className="text-xl font-black text-amber-300">{winRate}%</div>
            <div className="text-[10px] uppercase text-slate-400 font-bold">
              Tỷ Lệ Thắng
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 11. SUB-COMPONENT: CỔNG QUẢN TRỊ BẦU SÔ / BAN TỔ CHỨC (ADMIN PORTAL)
// ============================================================================
function AdminPortal({
  players,
  pendingPlayers,
  pendingMatches,
  approvedPlayers,
  matches,
  adminSubTab,
  setAdminSubTab,
  adminPin,
  setAdminPin,
  savePlayerToDB,
  deletePlayerFromDB,
  saveMatchToDB,
  deleteMatchFromDB,
  saveAnnouncementToDB,
  setShowCreateMatchModal,
  setEditingPlayer,
  handleCopyZaloMessage,
  showToast,
}) {
  // State đổi mã PIN Bầu Sô
  const [newPinInput, setNewPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');

  // State cho Quỹ Tiền Sân (Match Fee Tracker)
  const upcomingMatches = matches.filter((m) => m.status === 'upcoming');
  const [selectedFeeMatchId, setSelectedFeeMatchId] = useState(
    upcomingMatches[0]?.id || matches[0]?.id || ''
  );

  // State cho Báo Cáo Kết Quả Sau Trận (Post-Match Report)
  const [reportMatchId, setReportMatchId] = useState(
    upcomingMatches[0]?.id || matches[0]?.id || ''
  );
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);
  const [mvpId, setMvpId] = useState('');
  const [playerStatsDelta, setPlayerStatsDelta] = useState({}); // { [pid]: { goals: 0, assists: 0, status: 'ontime' | 'late' | 'noshow' } }

  // State cho Thông báo nhanh
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');

  const feeMatch = matches.find((m) => m.id === selectedFeeMatchId);
  const reportMatch = matches.find((m) => m.id === reportMatchId);

  // Cập nhật chỉ số bàn thắng/kiến tạo/chuyên cần cho từng cầu thủ trong Post-Match Report
  const updateDelta = (pid, field, value) => {
    setPlayerStatsDelta((prev) => ({
      ...prev,
      [pid]: {
        goals: prev[pid]?.goals || 0,
        assists: prev[pid]?.assists || 0,
        attendance: prev[pid]?.attendance || 'ontime',
        [field]: value,
      },
    }));
  };

  // Lưu báo cáo kết quả sau trận & tự động cập nhật thống kê thực tế của tất cả cầu thủ ra sân
  const handleFinalizeMatchResult = async (e) => {
    e.preventDefault();
    if (!reportMatch) return;

    const regList = reportMatch.registeredIds || [
      ...reportMatch.teamA,
      ...reportMatch.teamB,
    ];
    const officialIds = regList.slice(0, reportMatch.maxPlayers);

    const sA = Number(scoreA);
    const sB = Number(scoreB);

    for (const pid of officialIds) {
      const p = players.find((item) => item.id === pid);
      if (!p) continue;

      const delta = playerStatsDelta[pid] || {
        goals: 0,
        assists: 0,
        attendance: 'ontime',
      };
      const inA = reportMatch.teamA.includes(pid);
      const inB = reportMatch.teamB.includes(pid);
      const isWin = (inA && sA > sB) || (inB && sB > sA);

      // Tính điểm chuyên cần / uy tín thực tế
      let newAttendance = p.attendanceScore || 95;
      if (delta.attendance === 'ontime') {
        newAttendance = Math.min(100, newAttendance + 1);
      } else if (delta.attendance === 'late') {
        newAttendance = Math.max(0, newAttendance - 3);
      } else if (delta.attendance === 'noshow') {
        newAttendance = Math.max(0, newAttendance - 10); // Trừ mạnh nếu bùng kèo!
      }

      const attendedMatch = delta.attendance !== 'noshow' ? 1 : 0;

      await savePlayerToDB({
        ...p,
        matches: (p.matches || 0) + attendedMatch,
        wins: (p.wins || 0) + (attendedMatch && isWin ? 1 : 0),
        goals: (p.goals || 0) + Number(delta.goals || 0),
        assists: (p.assists || 0) + Number(delta.assists || 0),
        mvp: (p.mvp || 0) + (mvpId === pid ? 1 : 0),
        attendanceScore: newAttendance,
        rating:
          mvpId === pid
            ? Math.min(10, Number(((p.rating || 7.5) + 0.2).toFixed(1)))
            : Number(p.rating || 7.5),
      });
    }

    await saveMatchToDB({
      ...reportMatch,
      status: 'completed',
      isLocked: true,
      scoreA: sA,
      scoreB: sB,
      mvpId,
    });

    setPlayerStatsDelta({});
    showToast(
      'Đã chốt kết quả trận đấu, cộng bàn thắng/kiến tạo và cập nhật điểm uy tín cho anh em!'
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Bầu Sô */}
      <div className="bg-gradient-to-r from-amber-500/20 via-slate-900 to-slate-900 border border-amber-400/40 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded bg-amber-400 text-slate-950">
            Cổng Điều Hành Bầu Sô / Ban Tổ Chức
          </span>
          <h1 className="text-2xl font-black text-white mt-2">
            Quản Lý Hội Bóng Đá Thực Tế
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
            Duyệt thành viên mới, theo dõi thu tiền sân từng trận, chốt kết quả
            & chấm điểm uy tín đúng giờ.
          </p>
        </div>

        <button
          onClick={() => setShowCreateMatchModal(true)}
          className="px-4 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-black flex items-center gap-2 shrink-0 shadow-lg"
        >
          <Plus className="w-4 h-4 stroke-[3]" /> Tạo Kèo Mới
        </button>
      </div>

      {/* Sub-Navigation Tabs của Bầu Sô */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        {[
          {
            id: 'approvals',
            label: `Duyệt Cầu Thủ (${pendingPlayers.length})`,
            icon: UserCheck,
          },
          {
            id: 'matches',
            label: `Quản Lý & Duyệt Kèo (${
              pendingMatches.length > 0
                ? `${pendingMatches.length} chờ duyệt`
                : matches.length
            })`,
            icon: Calendar,
          },
          { id: 'fees', label: 'Quỹ & Tiền Sân', icon: Wallet },
          {
            id: 'results',
            label: 'Nhập Kết Quả & Chấm Điểm',
            icon: ClipboardList,
          },
          { id: 'broadcast', label: 'Thông Báo Hội', icon: Megaphone },
          { id: 'settings', label: 'Đổi Mã PIN', icon: Lock },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setAdminSubTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                adminSubTab === t.id
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* ADMIN SUB-TAB 1: PHÊ DUYỆT CẦU THỦ MỚI & QUẢN LÝ THÀNH VIÊN          */}
      {/* -------------------------------------------------------------------- */}
      {adminSubTab === 'approvals' && (
        <div className="space-y-6">
          {/* Danh sách chờ duyệt */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <h3 className="text-base font-black text-amber-400 mb-3 flex items-center gap-2">
              <UserPlus className="w-5 h-5" />
              Hồ Sơ Xin Gia Nhập Hội Đang Chờ Duyệt ({pendingPlayers.length})
            </h3>
            {pendingPlayers.length === 0 ? (
              <p className="text-sm text-slate-400 py-4 text-center bg-slate-950/60 rounded-xl">
                Hiện không có hồ sơ mới nào đang chờ phê duyệt.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {pendingPlayers.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 rounded-xl bg-slate-950 border border-amber-500/30 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-br ${p.avatarBg} flex items-center justify-center text-white font-black overflow-hidden shrink-0 border border-white/15`}
                      >
                        {p.avatarUrl ? (
                          <img
                            src={p.avatarUrl}
                            alt={p.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          p.number
                        )}
                      </div>
                      <div>
                        <div className="font-black text-white text-base">
                          {p.name}{' '}
                          <span className="text-amber-400 text-xs">
                            (#{p.number} - {normalizePosition(p.position)})
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5">
                          Biệt danh: {p.nickname} • Chân {p.foot} • {p.height}
                        </div>
                        <div className="text-xs text-sky-400 mt-0.5">
                          📞 {p.phone} • 📍 {p.area}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={async () => {
                          await savePlayerToDB({ ...p, status: 'approved' });
                          showToast(
                            `Đã duyệt ${p.name} chính thức gia nhập hội!`
                          );
                        }}
                        className="px-3 py-2 rounded-xl bg-[#00FF87] text-slate-950 font-black text-xs flex items-center gap-1"
                      >
                        <Check className="w-4 h-4" /> Duyệt
                      </button>
                      <button
                        onClick={async () => {
                          await deletePlayerFromDB(p.id);
                          showToast(`Đã từ chối hồ sơ của ${p.name}.`, 'error');
                        }}
                        className="px-3 py-2 rounded-xl bg-rose-500/20 text-rose-300 font-bold text-xs"
                      >
                        Từ chối
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Danh sách toàn bộ thành viên chính thức */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <h3 className="text-base font-black text-white mb-3">
              Danh Sách Thành Viên Chính Thức ({approvedPlayers.length})
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400">
                    <th className="py-2.5 px-3">Cầu thủ</th>
                    <th className="py-2.5 px-3">Vị trí</th>
                    <th className="py-2.5 px-3">SĐT / Zalo</th>
                    <th className="py-2.5 px-3 text-center">Uy tín giờ</th>
                    <th className="py-2.5 px-3 text-center">Rating</th>
                    <th className="py-2.5 px-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {approvedPlayers.map((p) => (
                    <tr key={p.id}>
                      <td className="py-2.5 px-3 font-bold text-white">
                        {p.name}{' '}
                        <span className="text-slate-400 text-xs">
                          ({p.nickname})
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-[#00FF87] font-bold">
                        {normalizePosition(p.position)} (#{p.number})
                      </td>
                      <td className="py-2.5 px-3 text-slate-300 text-xs">
                        {p.phone || '-'}
                      </td>
                      <td className="py-2.5 px-3 text-center font-bold text-emerald-400">
                        {p.attendanceScore}%
                      </td>
                      <td className="py-2.5 px-3 text-center font-black text-amber-400">
                        {p.rating}
                      </td>
                      <td className="py-2.5 px-3 text-right space-x-2">
                        <button
                          onClick={() => setEditingPlayer(p)}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-sky-400"
                        >
                          Sửa chỉ số
                        </button>
                        <button
                          onClick={async () => {
                            await deletePlayerFromDB(p.id);
                            showToast(
                              `Đã xóa ${p.name} khỏi danh sách.`,
                              'error'
                            );
                          }}
                          className="px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-xs font-bold text-rose-400"
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* ADMIN SUB-TAB 2: QUẢN LÝ & XÉT DUYỆT KÈO ĐẤU                         */}
      {/* -------------------------------------------------------------------- */}
      {adminSubTab === 'matches' && (
        <div className="space-y-4">
          {pendingMatches.length > 0 && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/50 space-y-3">
              <h4 className="text-sm font-black text-amber-300 flex items-center gap-2">
                ⏳ Kèo Đấu Thành Viên Tạo Đang Chờ Xét Duyệt (
                {pendingMatches.length})
              </h4>
              {pendingMatches.map((m) => (
                <div
                  key={m.id}
                  className="bg-slate-950 border border-amber-500/40 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-black text-white text-base">
                      {m.title}
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Người tạo:{' '}
                      <strong className="text-amber-300">
                        {m.createdBy || 'Thành viên'}
                      </strong>{' '}
                      • ⏰ {m.time} ({m.date}) • 🏟️ {m.venue} • 👥{' '}
                      {m.maxPlayers} người
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={async () => {
                        await saveMatchToDB({
                          ...m,
                          approvalStatus: 'approved',
                        });
                        showToast(`Đã phê duyệt kèo "${m.title}"!`);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#00FF87] text-slate-950 font-black text-xs flex items-center gap-1"
                    >
                      <Check className="w-4 h-4" /> Phê Duyệt Kèo
                    </button>
                    <button
                      onClick={async () => {
                        await deleteMatchFromDB(m.id);
                        showToast('Đã từ chối & xóa kèo đấu.', 'error');
                      }}
                      className="px-3 py-2 rounded-xl bg-rose-500/20 text-rose-300 font-bold text-xs"
                    >
                      Từ Chối
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {matches.map((m) => {
            const regCount = (
              m.registeredIds || [
                ...(m.teamA || []),
                ...(m.teamB || []),
                ...(m.teamC || []),
                ...(m.teamD || []),
              ]
            ).length;
            const isPendingMatch = m.approvalStatus === 'pending';
            return (
              <div
                key={m.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-black text-white text-base">
                      {m.title}
                    </span>
                    {isPendingMatch && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-400/40">
                        CHỜ DUYỆT
                      </span>
                    )}
                    {m.isPinned && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded bg-amber-400 text-slate-950">
                        ĐANG GHIM
                      </span>
                    )}
                    {m.isLocked && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                        ĐÃ KHÓA SỔ
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    ⏰ {m.time} ({m.date}) • 🏟️ {m.venue} • 👥 {regCount}/
                    {m.maxPlayers} người • 💰 {formatVND(m.totalPitchFee)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {isPendingMatch && (
                    <button
                      onClick={async () => {
                        await saveMatchToDB({
                          ...m,
                          approvalStatus: 'approved',
                        });
                        showToast(`Đã duyệt kèo "${m.title}"!`);
                      }}
                      className="px-3 py-2 rounded-xl bg-[#00FF87] text-slate-950 text-xs font-black"
                    >
                      ✓ Duyệt Kèo
                    </button>
                  )}
                  <button
                    onClick={() => handleCopyZaloMessage(m)}
                    className="px-3 py-2 rounded-xl bg-emerald-500/20 text-[#00FF87] text-xs font-extrabold flex items-center gap-1"
                  >
                    <Copy className="w-3.5 h-3.5" /> Copy Zalo
                  </button>
                  <button
                    onClick={async () => {
                      await saveMatchToDB({ ...m, isPinned: !m.isPinned });
                      showToast(
                        m.isPinned
                          ? 'Đã bỏ ghim kèo'
                          : 'Đã ghim kèo lên đầu trang!'
                      );
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-bold ${
                      m.isPinned
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {m.isPinned ? 'Bỏ Ghim' : 'Ghim Kèo'}
                  </button>
                  <button
                    onClick={async () => {
                      await saveMatchToDB({ ...m, isLocked: !m.isLocked });
                      showToast(
                        m.isLocked
                          ? 'Đã mở lại đăng ký kèo'
                          : 'Đã khóa sổ danh sách kèo!'
                      );
                    }}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1"
                  >
                    {m.isLocked ? (
                      <>
                        <Unlock className="w-3.5 h-3.5" /> Mở Sổ
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" /> Chốt Sổ
                      </>
                    )}
                  </button>
                  <button
                    onClick={async () => {
                      await deleteMatchFromDB(m.id);
                      showToast('Đã xóa kèo đấu.', 'error');
                    }}
                    className="p-2 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500/30"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* ADMIN SUB-TAB 3: QUẢN LÝ QUỸ & TIỀN SÂN TỪNG TRẬN (MATCH FEE TRACKER)*/}
      {/* -------------------------------------------------------------------- */}
      {adminSubTab === 'fees' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <Wallet className="w-5 h-5 text-amber-400" />
                Bảng Thu Tiền Sân & Quỹ Nước
              </h3>
              <p className="text-xs text-slate-400">
                Tích chọn những cầu thủ đã chuyển khoản hoặc đóng tiền mặt trên
                sân.
              </p>
            </div>
            <select
              value={selectedFeeMatchId}
              onChange={(e) => setSelectedFeeMatchId(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-bold text-white"
            >
              {matches.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title} ({m.date})
                </option>
              ))}
            </select>
          </div>

          {feeMatch &&
            (() => {
              const regList = feeMatch.registeredIds || [
                ...feeMatch.teamA,
                ...feeMatch.teamB,
              ];
              const officialIds = regList.slice(0, feeMatch.maxPlayers);
              const feePerPerson = Math.ceil(
                (feeMatch.totalPitchFee || 0) /
                  (officialIds.length || feeMatch.maxPlayers)
              );
              const paidList = feeMatch.paidPlayers || [];
              const paidCount = officialIds.filter((id) =>
                paidList.includes(id)
              ).length;
              const totalCollected = paidCount * feePerPerson;
              const remaining = Math.max(
                0,
                (feeMatch.totalPitchFee || 0) - totalCollected
              );

              return (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-xs text-slate-400">
                        Tổng tiền sân cần thu
                      </span>
                      <div className="text-xl font-black text-white mt-1">
                        {formatVND(feeMatch.totalPitchFee)}
                      </div>
                      <span className="text-[11px] text-amber-400">
                        Chia đều: ~{formatVND(feePerPerson)}/người
                      </span>
                    </div>
                    <div className="p-4 rounded-xl bg-emerald-950/40 border border-[#00FF87]/30">
                      <span className="text-xs text-slate-300">
                        Đã thu ({paidCount}/{officialIds.length} người)
                      </span>
                      <div className="text-xl font-black text-[#00FF87] mt-1">
                        {formatVND(totalCollected)}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30">
                      <span className="text-xs text-slate-300">
                        Còn thiếu phải thu
                      </span>
                      <div className="text-xl font-black text-rose-400 mt-1">
                        {formatVND(remaining)}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {officialIds.map((pid) => {
                      const p = players.find((item) => item.id === pid);
                      if (!p) return null;
                      const isPaid = paidList.includes(pid);
                      return (
                        <div
                          key={pid}
                          onClick={async () => {
                            const nextPaid = isPaid
                              ? paidList.filter((id) => id !== pid)
                              : [...paidList, pid];
                            await saveMatchToDB({
                              ...feeMatch,
                              paidPlayers: nextPaid,
                            });
                          }}
                          className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                            isPaid
                              ? 'bg-emerald-950/30 border-[#00FF87]/50'
                              : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div>
                            <div className="font-bold text-white text-sm">
                              {p.name}
                            </div>
                            <div className="text-xs text-slate-400">
                              {formatVND(feePerPerson)} •{' '}
                              {normalizePosition(p.position)}
                            </div>
                          </div>
                          <span
                            className={`px-3 py-1.5 rounded-lg text-xs font-black ${
                              isPaid
                                ? 'bg-[#00FF87] text-slate-950'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {isPaid ? '✓ Đã Đóng' : 'Chưa Đóng'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()}
        </div>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* ADMIN SUB-TAB 4: CHẤM ĐIỂM & NHẬP KẾT QUẢ SAU TRẬN (POST-MATCH)      */}
      {/* -------------------------------------------------------------------- */}
      {adminSubTab === 'results' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-[#00FF87]" />
                Báo Cáo Kết Quả & Chấm Điểm Uy Tín Sau Trận
              </h3>
              <p className="text-xs text-slate-400">
                Cập nhật tỷ số, bàn thắng, kiến tạo, bình chọn MVP và tự động
                cộng/trừ điểm uy tín giờ giấc.
              </p>
            </div>
            <select
              value={reportMatchId}
              onChange={(e) => setReportMatchId(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-bold text-white"
            >
              {matches.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title} (
                  {m.status === 'completed' ? 'Đã chốt' : 'Chờ nhập kết quả'})
                </option>
              ))}
            </select>
          </div>

          {reportMatch &&
            (() => {
              const regList = reportMatch.registeredIds || [
                ...reportMatch.teamA,
                ...reportMatch.teamB,
              ];
              const officialIds = regList.slice(0, reportMatch.maxPlayers);

              return (
                <form
                  onSubmit={handleFinalizeMatchResult}
                  className="space-y-5"
                >
                  {/* Nhập tỷ số 2 đội */}
                  <div className="grid grid-cols-3 items-center gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
                    <div>
                      <label className="block text-xs font-black text-white mb-2">
                        ĐỘI A (ÁO SÁNG)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={scoreA}
                        onChange={(e) => setScoreA(e.target.value)}
                        className="w-20 mx-auto text-center text-2xl font-black py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
                      />
                    </div>
                    <div className="text-xl font-black text-slate-500">VS</div>
                    <div>
                      <label className="block text-xs font-black text-[#00FF87] mb-2">
                        ĐỘI B (ÁO TỐI)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={scoreB}
                        onChange={(e) => setScoreB(e.target.value)}
                        className="w-20 mx-auto text-center text-2xl font-black py-2 rounded-xl bg-slate-900 border border-slate-700 text-[#00FF87]"
                      />
                    </div>
                  </div>

                  {/* Chọn MVP trận đấu */}
                  <div>
                    <label className="block text-xs font-bold text-amber-400 mb-1.5">
                      ⭐ Bình chọn Cầu Thủ Xuất Sắc Nhất Trận (MVP)
                    </label>
                    <select
                      value={mvpId}
                      onChange={(e) => setMvpId(e.target.value)}
                      className="w-full sm:w-80 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white"
                    >
                      <option value="">-- Chọn MVP trận đấu --</option>
                      {officialIds.map((pid) => {
                        const p = players.find((item) => item.id === pid);
                        return p ? (
                          <option key={pid} value={pid}>
                            {p.name} (#{p.number} -{' '}
                            {normalizePosition(p.position)})
                          </option>
                        ) : null;
                      })}
                    </select>
                  </div>

                  {/* Bảng chấm bàn thắng, kiến tạo & điểm chuyên cần từng người */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400">
                          <th className="py-2.5 px-3">Cầu thủ ra sân</th>
                          <th className="py-2.5 px-3 text-center">Bàn thắng</th>
                          <th className="py-2.5 px-3 text-center">Kiến tạo</th>
                          <th className="py-2.5 px-3 text-right">
                            Kỷ luật giờ giấc
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/70">
                        {officialIds.map((pid) => {
                          const p = players.find((item) => item.id === pid);
                          if (!p) return null;
                          const delta = playerStatsDelta[pid] || {
                            goals: 0,
                            assists: 0,
                            attendance: 'ontime',
                          };
                          return (
                            <tr key={pid}>
                              <td className="py-2.5 px-3 font-bold text-white">
                                {p.name}{' '}
                                <span className="text-[11px] text-slate-400">
                                  (
                                  {reportMatch.teamA.includes(pid)
                                    ? 'Áo Sáng'
                                    : 'Áo Tối'}
                                  )
                                </span>
                              </td>
                              <td className="py-2.5 px-3 text-center">
                                <input
                                  type="number"
                                  min={0}
                                  value={delta.goals}
                                  onChange={(e) =>
                                    updateDelta(pid, 'goals', e.target.value)
                                  }
                                  className="w-14 text-center py-1 rounded bg-slate-950 border border-slate-700 text-[#00FF87] font-bold"
                                />
                              </td>
                              <td className="py-2.5 px-3 text-center">
                                <input
                                  type="number"
                                  min={0}
                                  value={delta.assists}
                                  onChange={(e) =>
                                    updateDelta(pid, 'assists', e.target.value)
                                  }
                                  className="w-14 text-center py-1 rounded bg-slate-950 border border-slate-700 text-sky-400 font-bold"
                                />
                              </td>
                              <td className="py-2.5 px-3 text-right">
                                <select
                                  value={delta.attendance}
                                  onChange={(e) =>
                                    updateDelta(
                                      pid,
                                      'attendance',
                                      e.target.value
                                    )
                                  }
                                  className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white"
                                >
                                  <option value="ontime">
                                    ✅ Đúng giờ (+1% uy tín)
                                  </option>
                                  <option value="late">
                                    ⚠️ Đi trễ (-3% uy tín)
                                  </option>
                                  <option value="noshow">
                                    ❌ Bùng kèo / Vắng (-10%)
                                  </option>
                                </select>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#00FF87] hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg"
                  >
                    Lưu Kết Quả & Cập Nhật Bảng Xếp Hạng
                  </button>
                </form>
              );
            })()}
        </div>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* ADMIN SUB-TAB 5: ĐĂNG THÔNG BÁO TOÀN HỘI                             */}
      {/* -------------------------------------------------------------------- */}
      {adminSubTab === 'broadcast' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 max-w-2xl">
          <h3 className="text-lg font-black text-white flex items-center gap-2 mb-3">
            <Megaphone className="w-5 h-5 text-[#00FF87]" />
            Đăng Thông Báo Mới Lên Banner Trang Chủ
          </h3>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!annTitle || !annContent) return;
              await saveAnnouncementToDB({
                id: 'a_' + Date.now(),
                title: annTitle,
                content: annContent,
                author: 'Bầu Sô / BTC',
                createdAt: 'Vừa xong',
              });
              setAnnTitle('');
              setAnnContent('');
              showToast('Đã ghim thông báo mới lên đầu trang!');
            }}
            className="space-y-3 text-sm"
          >
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Tiêu đề thông báo
              </label>
              <input
                required
                type="text"
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                placeholder="VD: CHỐT SÂN THỨ 4 - ANH EM ĐÓNG QUỸ THÁNG 12"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Nội dung chi tiết
              </label>
              <textarea
                required
                rows={3}
                value={annContent}
                onChange={(e) => setAnnContent(e.target.value)}
                placeholder="Nhập lời nhắn gửi tới toàn thể anh em trong đội..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#00FF87] text-slate-950 font-black text-sm"
            >
              Phát Thông Báo Ngay
            </button>
          </form>
        </div>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* ADMIN SUB-TAB 6: ĐỔI MÃ PIN BẦU SÔ / QUẢN LÝ APP                     */}
      {/* -------------------------------------------------------------------- */}
      {adminSubTab === 'settings' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 max-w-md">
          <h3 className="text-lg font-black text-amber-400 flex items-center gap-2 mb-2">
            <Lock className="w-5 h-5" />
            Đổi Mã PIN Cổng Bầu Sô
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            Mã PIN hiện tại đang dùng:{' '}
            <strong className="text-white">{adminPin}</strong>. Bạn có thể đổi
            sang mã PIN 4–6 số riêng để bảo mật quyền duyệt kèo và thu tiền sân.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (newPinInput.length < 4) {
                showToast('Mã PIN mới phải có từ 4 đến 6 ký tự!', 'error');
                return;
              }
              if (newPinInput !== confirmPinInput) {
                showToast('Xác nhận mã PIN mới chưa trùng khớp!', 'error');
                return;
              }
              setAdminPin(newPinInput);
              setNewPinInput('');
              setConfirmPinInput('');
              showToast(
                `Đã đổi mã PIN Bầu Sô thành công sang "${newPinInput}"!`
              );
            }}
            className="space-y-3 text-sm"
          >
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Mã PIN mới (4-6 số) *
              </label>
              <input
                required
                type="password"
                maxLength={6}
                value={newPinInput}
                onChange={(e) => setNewPinInput(e.target.value)}
                placeholder="Nhập mã PIN mới..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white tracking-widest font-black"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Xác nhận lại mã PIN mới *
              </label>
              <input
                required
                type="password"
                maxLength={6}
                value={confirmPinInput}
                onChange={(e) => setConfirmPinInput(e.target.value)}
                placeholder="Nhập lại mã PIN mới..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white tracking-widest font-black"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm transition"
            >
              Lưu Mã PIN Mới
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
