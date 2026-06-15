import { useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { useChart } from "@/lib/chart-context";
import { ChartBoard } from "@/components/ChartBoard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { STAR_DESCRIPTIONS_VN, STAR_NAMES_VN, PALACE_NAMES_VN } from "@/lib/ziwei/constants";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { generateChart } from "@/lib/ziwei/algorithm";

export default function Results() {
  const [, setLocation] = useLocation();
  const { chart, birthInfo, setChart } = useChart();

  useEffect(() => {
    // If we have birthInfo but no chart (e.g. page refresh), regenerate it
    if (!chart && birthInfo) {
      try {
        setChart(generateChart(birthInfo));
      } catch (e) {
        setLocation("/");
      }
    } else if (!chart && !birthInfo) {
      setLocation("/");
    }
  }, [chart, birthInfo, setLocation, setChart]);

  if (!chart || !birthInfo) return null;

  const mingPalace = chart.palaces.find(p => p.isMingGong);
  const mingMajorStars = mingPalace?.stars.filter(s => s.type === 'major') || [];

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <div className="container max-w-6xl mx-auto px-4 py-8">
        
        <Button 
          variant="ghost" 
          onClick={() => setLocation("/")}
          className="mb-6 -ml-4 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Lập lá số mới
        </Button>

        <header className="mb-8 border-b border-border pb-6">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
            Lá Số Tử Vi: {birthInfo.name || "Vô Danh"}
          </h1>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
            <p>Dương Lịch: {birthInfo.day}/{birthInfo.month}/{birthInfo.year}</p>
            <p>Âm Lịch: Ngày {chart.lunarInfo.lunarDay} Tháng {chart.lunarInfo.lunarMonth} Năm {chart.lunarInfo.lunarYear}</p>
            <p>Giới tính: {birthInfo.gender === 'male' ? 'Nam' : 'Nữ'}</p>
            <p>Mệnh Cung: {PALACE_NAMES_VN[chart.palaces.find(p => p.isMingGong)?.name ?? ''] ?? chart.palaces.find(p => p.isMingGong)?.name}</p>
          </div>
        </header>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <ChartBoard chart={chart} />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Tabs defaultValue="tong-quan" className="w-full">
              <TabsList className="w-full flex justify-start overflow-x-auto bg-card border border-border rounded-lg p-1 h-auto flex-wrap">
                <TabsTrigger value="tong-quan" className="flex-1 min-w-[100px] font-serif">Tổng Quan</TabsTrigger>
                <TabsTrigger value="tinh-duyen" className="flex-1 min-w-[100px] font-serif">Tình Duyên</TabsTrigger>
                <TabsTrigger value="su-nghiep" className="flex-1 min-w-[100px] font-serif">Sự Nghiệp</TabsTrigger>
                <TabsTrigger value="tai-loc" className="flex-1 min-w-[100px] font-serif">Tài Lộc</TabsTrigger>
                <TabsTrigger value="suc-khoe" className="flex-1 min-w-[100px] font-serif">Sức Khỏe</TabsTrigger>
              </TabsList>

              <div className="mt-6 bg-card border border-border rounded-xl p-6 shadow-sm">
                <TabsContent value="tong-quan" className="mt-0 outline-none">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-6">Bản Mệnh Trọn Đời</h3>
                  {mingMajorStars.length === 0 ? (
                    <div className="text-muted-foreground">
                      <p className="mb-4">Mệnh Vô Chính Diệu (không có chính tinh tọa thủ). Người có mệnh vô chính diệu thường có khả năng thích nghi cao, khéo léo, nhưng cuộc đời dễ trải qua nhiều biến động. Tùy thuộc vào sao mượn từ cung đối diện mà luận đoán.</p>
                      {mingPalace?.borrowedStars && (
                        <p>Các sao mượn: <strong className="text-foreground">{mingPalace.borrowedStars.map(s => STAR_NAMES_VN[s] || s).join(', ')}</strong></p>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-8">
                      {mingMajorStars.map((star, idx) => {
                        const desc = STAR_DESCRIPTIONS_VN[star.name];
                        if (!desc) return null;
                        return (
                          <div key={idx} className="border-l-2 border-primary pl-4">
                            <h4 className="text-xl font-bold text-foreground mb-1">{STAR_NAMES_VN[star.name]}</h4>
                            <div className="text-sm text-primary mb-3 font-medium">{desc.keywords} • {desc.nature}</div>
                            <p className="text-muted-foreground leading-relaxed">{desc.desc}</p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="tinh-duyen" className="mt-0 outline-none">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-6">Phu Thê & Tình Duyên</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Đây là phần luận giải tĩnh mẫu dựa trên lá số. Để luận đoán chi tiết về cung Phu Thê, cần kết hợp các sao tại cung Phu Thê và các cát/hung tinh hội chiếu.
                    Người có Mệnh Cung hội tụ các sao trên thường có xu hướng tình cảm khá đặc biệt, cần sự thấu hiểu từ người bạn đời.
                  </p>
                </TabsContent>

                <TabsContent value="su-nghiep" className="mt-0 outline-none">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-6">Quan Lộc & Sự Nghiệp</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Con đường sự nghiệp chịu ảnh hưởng lớn từ cung Quan Lộc và Mệnh Cung. Sự kiên trì và định hướng đúng đắn sẽ quyết định thành tựu. 
                    Nên lựa chọn ngành nghề phù hợp với ngũ hành và tinh diệu chủ quản.
                  </p>
                </TabsContent>

                <TabsContent value="tai-loc" className="mt-0 outline-none">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-6">Tài Bạch & Tiền Tài</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Cung Tài Bạch thể hiện cách kiếm tiền và quản lý tài chính. Sự hưng vượng của tài lộc phụ thuộc vào thời vận và các sao cát hóa (Lộc, Quyền).
                    Người có sao cát tọa Tài Bạch hay Mệnh Cung thường có khả năng tích lũy tài sản tốt, chỉ cần chú ý không để hung tinh hóa Kỵ làm phá tài.
                  </p>
                </TabsContent>

                <TabsContent value="suc-khoe" className="mt-0 outline-none">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-6">Sức Khỏe & Tật Ách</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Cung Tật Ách phản ánh sức khỏe tổng thể và các bệnh tiềm ẩn. Ngũ Hành Cục của mệnh người ảnh hưởng đến cơ quan nào dễ có vấn đề nhất trong cuộc đời.
                    Nên chú ý bảo vệ sức khỏe khi Đại Hạn hoặc Lưu Niên đi qua cung Tật Ách có hung tinh. Duy trì lối sống lành mạnh, tập luyện thể thao để củng cố nguyên khí.
                  </p>
                </TabsContent>
              </div>
            </Tabs>
          </div>

          <div>
            <h3 className="text-xl font-serif font-bold text-primary mb-4 flex items-center">
              <span className="w-8 h-px bg-primary mr-3"></span>
              Đại Hạn (10 năm)
            </h3>
            <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
              <div className="space-y-1 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-border">
                {chart.daXians.map((dx, idx) => {
                  const isCurrent = idx === chart.currentDaXianIndex;
                  return (
                    <div key={idx} className={`relative flex items-center justify-between p-3 rounded-lg transition-colors ${isCurrent ? 'bg-primary/10 border border-primary/30' : 'hover:bg-muted/50'}`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full flex-shrink-0 z-10 ${isCurrent ? 'bg-primary ring-4 ring-primary/20' : 'bg-muted-foreground'}`} />
                        <div>
                          <span className={`font-mono font-medium ${isCurrent ? 'text-primary' : 'text-foreground'}`}>
                            {dx.startAge} - {dx.endAge}
                          </span>
                          <span className="ml-2 text-sm text-muted-foreground block md:inline">
                            tuổi
                          </span>
                        </div>
                      </div>
                      <div className={`text-sm font-medium ${isCurrent ? 'text-primary' : 'text-muted-foreground'}`}>
                        {dx.palaceName}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
