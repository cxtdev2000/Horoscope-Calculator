export const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
export const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

export const SHICHEN = [
  { branch: 0, name: '子时', range: '23:00-01:00', vn: 'Tý (23:00-01:00)' },
  { branch: 1, name: '丑时', range: '01:00-03:00', vn: 'Sửu (01:00-03:00)' },
  { branch: 2, name: '寅时', range: '03:00-05:00', vn: 'Dần (03:00-05:00)' },
  { branch: 3, name: '卯时', range: '05:00-07:00', vn: 'Mão (05:00-07:00)' },
  { branch: 4, name: '辰时', range: '07:00-09:00', vn: 'Thìn (07:00-09:00)' },
  { branch: 5, name: '巳时', range: '09:00-11:00', vn: 'Tỵ (09:00-11:00)' },
  { branch: 6, name: '午时', range: '11:00-13:00', vn: 'Ngọ (11:00-13:00)' },
  { branch: 7, name: '未时', range: '13:00-15:00', vn: 'Mùi (13:00-15:00)' },
  { branch: 8, name: '申时', range: '15:00-17:00', vn: 'Thân (15:00-17:00)' },
  { branch: 9, name: '酉时', range: '17:00-19:00', vn: 'Dậu (17:00-19:00)' },
  { branch: 10, name: '戌时', range: '19:00-21:00', vn: 'Tuất (19:00-21:00)' },
  { branch: 11, name: '亥时', range: '21:00-23:00', vn: 'Hợi (21:00-23:00)' },
];

export const STEMS_VN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
export const BRANCHES_VN = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

export const PALACE_NAMES_VN: Record<string, string> = {
  '命宫': 'Mệnh Cung',
  '兄弟宫': 'Huynh Đệ Cung',
  '夫妻宫': 'Phu Thê Cung',
  '子女宫': 'Tử Nữ Cung',
  '财帛宫': 'Tài Bạch Cung',
  '疾厄宫': 'Tật Ách Cung',
  '迁移宫': 'Thiên Di Cung',
  '交友宫': 'Giao Hữu Cung',
  '官禄宫': 'Quan Lộc Cung',
  '田宅宫': 'Điền Trạch Cung',
  '福德宫': 'Phúc Đức Cung',
  '父母宫': 'Phụ Mẫu Cung',
};

export const STAR_NAMES_VN: Record<string, string> = {
  '紫微': 'Tử Vi',
  '天机': 'Thiên Cơ',
  '太阳': 'Thái Dương',
  '武曲': 'Vũ Khúc',
  '天同': 'Thiên Đồng',
  '廉贞': 'Liêm Trinh',
  '天府': 'Thiên Phủ',
  '太阴': 'Thái Âm',
  '贪狼': 'Tham Lang',
  '巨门': 'Cự Môn',
  '天相': 'Thiên Tướng',
  '天梁': 'Thiên Lương',
  '七杀': 'Thất Sát',
  '破军': 'Phá Quân',
  '文昌': 'Văn Xương',
  '文曲': 'Văn Khúc',
  '左辅': 'Tả Phụ',
  '右弼': 'Hữu Bật',
  '天魁': 'Thiên Khôi',
  '天钺': 'Thiên Việt',
  '禄存': 'Lộc Tồn',
  '天马': 'Thiên Mã',
  '擎羊': 'Kình Dương',
  '陀罗': 'Đà La',
  '火星': 'Hỏa Tinh',
  '铃星': 'Linh Tinh',
  '地空': 'Địa Không',
  '地劫': 'Địa Kiếp',
  '天空': 'Thiên Không',
  '旬空': 'Tuần Không',
  '截路': 'Tiệt Lộ',
  '大耗': 'Đại Hao',
  '天使': 'Thiên Sứ',
  '天伤': 'Thiên Thương',
  '天官': 'Thiên Quan',
  '天福': 'Thiên Phúc',
  '天才': 'Thiên Tài',
  '天寿': 'Thiên Thọ',
  '三台': 'Tam Thai',
  '八座': 'Bát Tọa',
  '恩光': 'Ân Quang',
  '天贵': 'Thiên Quý',
  '台辅': 'Thai Phụ',
  '龙池': 'Long Trì',
  '凤阁': 'Phụng Các',
  '红鸾': 'Hồng Loan',
  '天喜': 'Thiên Hỷ',
  '孤辰': 'Cô Thần',
  '寡宿': 'Quả Tú',
};

export const SIHUA_VN: Record<string, string> = {
  '禄': 'Lộc',
  '权': 'Quyền',
  '科': 'Khoa',
  '忌': 'Kỵ',
};

export const WUXINGJU_VN: Record<string, string> = {
  '水二局': 'Thủy Nhị Cục',
  '木三局': 'Mộc Tam Cục',
  '金四局': 'Kim Tứ Cục',
  '土五局': 'Thổ Ngũ Cục',
  '火六局': 'Hỏa Lục Cục',
};

export const STAR_DESCRIPTIONS_VN: Record<string, { keywords: string; nature: string; desc: string }> = {
  '紫微': {
    keywords: 'Đế vương · Cao quý · Độc lập',
    nature: 'Trung tính thiên cát',
    desc: 'Sao chủ lệnh, thống lĩnh các sao. Người có sao này trong mệnh cung thường có khí chất cao ngạo, chủ quyền uy hiển đạt, trời sinh có khí chất lãnh đạo.',
  },
  '天机': {
    keywords: 'Trí tuệ · Mưu lược · Biến hóa',
    nature: 'Cát tinh',
    desc: 'Sao trí tuệ, chủ mưu lược và biến động. Thông minh linh hoạt, giỏi tính toán, tâm tư tế nhị, thích hợp làm kế hoạch, cố vấn, kỹ thuật.',
  },
  '太阳': {
    keywords: 'Dương cương · Quan quý · Hào phóng',
    nature: 'Cát tinh',
    desc: 'Sao quan lộc chủ, chủ danh tiếng và uy vọng. Hào phóng đại độ, coi trọng hình ảnh công chúng, lợi quan trường và công chức.',
  },
  '武曲': {
    keywords: 'Tài phú · Cương毅 · Quả đoán',
    nature: 'Trung tính',
    desc: 'Sao tài bạch chủ, chủ tài vụ và quyết đoán. Ý chí kiên định, hành động quả cảm, thích hợp tài chính, quân cảnh.',
  },
  '天同': {
    keywords: 'Ôn hòa · Hưởng phúc · Nhân duyên',
    nature: 'Cát tinh',
    desc: 'Sao phúc đức chủ, chủ hưởng thụ và nhân duyên. Tính tình ôn hòa, nhân duyên rất tốt, coi trọng chất lượng cuộc sống.',
  },
  '廉贞': {
    keywords: 'Tài nghệ · Đào hoa · Linh hoạt',
    nature: 'Hung trung hữu cát',
    desc: 'Sao đào hoa thứ, chủ tài nghệ và tình dục. Tài năng xuất chúng, tình cảm phong phú, thích hợp nghệ thuật, chính giới.',
  },
  '天府': {
    keywords: 'Tài khố · Ổn trọng · Bảo thủ',
    nature: 'Cát tinh',
    desc: 'Nam đẩu chủ tinh, chủ tài khố và tích lũy. Ổn trọng bảo thủ, năng lực quản lý tài chính mạnh, thích hợp quản lý hành chính.',
  },
  '太阴': {
    keywords: 'Nhu mỹ · Tài phú · Âm nhu',
    nature: 'Cát tinh',
    desc: 'Sao điền trạch chủ, chủ tài phú và âm nhu. Tế nhị dịu dàng, cảm thụ lực mạnh, nữ mệnh đặc tốt, lợi bất động sản.',
  },
  '贪狼': {
    keywords: 'Dục vọng · Đào hoa · Đa tài',
    nature: 'Trung tính',
    desc: 'Sao đào hoa, chủ dục vọng và tài nghệ. Đa tài đa nghệ, dục vọng mạnh, giao tiếp rộng rãi, thích hợp nghệ thuật, kinh doanh.',
  },
  '巨门': {
    keywords: 'Khẩu tài · Thị phi · Biện luận',
    nature: 'Hung trung hữu cát',
    desc: 'Sao ám tinh, chủ khẩu tài và thị phi. Khẩu tài xuất chúng, tư duy phân tích mạnh, thích hợp luật sư, giáo dục, truyền thông.',
  },
  '天相': {
    keywords: 'Phụ tá · Hành chính · Ấn tín',
    nature: 'Cát tinh',
    desc: 'Sao ấn tinh, chủ phụ tá và ấn tín. Giỏi phối hợp, coi trọng lễ tiết, chính trực giữ pháp, thích hợp mưu sĩ, hành chính, luật pháp.',
  },
  '天梁': {
    keywords: 'Hoá ấm · Y dược · Trưởng bối',
    nature: 'Cát tinh',
    desc: 'Sao ấm tinh, chủ già đời và che chở. Chính trực ổn trọng, lòng từ bi mạnh, ông trời sẽ bảo hộ, thích hợp y tế, công tác xã hội.',
  },
  '七杀': {
    keywords: 'Tướng tinh · Quả quyết · Khai sáng',
    nature: 'Hung tinh',
    desc: 'Sao tướng tinh, chủ cương liệt và khai sáng. Tính cách cương nghị, hành động lực mạnh, dám thách thức, thích hợp khởi nghiệp, quân cảnh.',
  },
  '破军': {
    keywords: 'Khai tạo · Biến động · Phá hoại',
    nature: 'Hung tinh',
    desc: 'Sao hao tinh, chủ biến động và khai thác. Dũng cảm phá vỡ, không sợ thay đổi, cuộc đời biến động nhiều nhưng có khí phách, thích hợp công việc khai phá.',
  },
};
