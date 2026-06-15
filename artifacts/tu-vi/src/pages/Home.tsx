import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { SHICHEN } from "@/lib/ziwei/constants";
import { generateChart } from "@/lib/ziwei/algorithm";
import { useChart } from "@/lib/chart-context";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().optional(),
  year: z.string().min(1, "Vui lòng chọn năm sinh"),
  month: z.string().min(1, "Vui lòng chọn tháng sinh"),
  day: z.string().min(1, "Vui lòng chọn ngày sinh"),
  hour: z.string().min(1, "Vui lòng chọn giờ sinh"),
  gender: z.enum(["male", "female"]),
});

export default function Home() {
  const [, setLocation] = useLocation();
  const { setChart, setBirthInfo } = useChart();
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      year: "1990",
      month: "1",
      day: "1",
      hour: "unknown",
      gender: "male",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    try {
      const birthInfo = {
        name: values.name,
        year: parseInt(values.year),
        month: parseInt(values.month),
        day: parseInt(values.day),
        hour: values.hour === 'unknown' ? 0 : parseInt(values.hour),
        gender: values.gender as "male" | "female",
      };
      
      const chart = generateChart(birthInfo);
      setBirthInfo(birthInfo);
      setChart(chart);
      setLocation("/ket-qua");
    } catch (error) {
      toast({
        title: "Lỗi tạo lá số",
        description: "Vui lòng kiểm tra lại thông tin ngày tháng năm sinh.",
        variant: "destructive",
      });
      console.error(error);
    }
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 130 }, (_, i) => (currentYear - i).toString());
  const months = Array.from({ length: 12 }, (_, i) => (i + 1).toString());
  const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString());

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* Background mystical elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />
      
      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl w-full"
        >
          <div className="text-center mb-10">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary mb-4 tracking-tight">Tử Vi Đẩu Số</h1>
            <p className="text-lg md:text-xl text-muted-foreground">Cánh cửa thấu hiểu vận mệnh và nhân sinh.</p>
          </div>

          <div className="bg-card/80 backdrop-blur-xl p-8 rounded-xl border border-border shadow-2xl">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Họ và tên (Tuỳ chọn)</FormLabel>
                      <FormControl>
                        <Input placeholder="Nhập tên của bạn" className="bg-background/50" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="day"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Ngày sinh</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background/50">
                              <SelectValue placeholder="Ngày" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {days.map((d) => (
                              <SelectItem key={d} value={d}>{d}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="month"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tháng sinh</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background/50">
                              <SelectValue placeholder="Tháng" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {months.map((m) => (
                              <SelectItem key={m} value={m}>Tháng {m}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="year"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Năm sinh</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background/50">
                              <SelectValue placeholder="Năm" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {years.map((y) => (
                              <SelectItem key={y} value={y}>{y}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="hour"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Giờ sinh</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background/50">
                              <SelectValue placeholder="Giờ" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="unknown">Không rõ giờ sinh</SelectItem>
                            {SHICHEN.map((h) => (
                              <SelectItem key={h.branch} value={h.branch.toString()}>{h.vn}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>Giới tính</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex gap-4"
                          >
                            <FormItem className="flex items-center space-x-2 space-y-0 bg-background/50 p-3 rounded-lg flex-1 border border-border cursor-pointer hover:bg-background transition-colors">
                              <FormControl>
                                <RadioGroupItem value="male" />
                              </FormControl>
                              <FormLabel className="font-normal w-full cursor-pointer">Nam</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-2 space-y-0 bg-background/50 p-3 rounded-lg flex-1 border border-border cursor-pointer hover:bg-background transition-colors">
                              <FormControl>
                                <RadioGroupItem value="female" />
                              </FormControl>
                              <FormLabel className="font-normal w-full cursor-pointer">Nữ</FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                <Button type="submit" className="w-full text-lg py-6 mt-4 hover:shadow-lg hover:shadow-primary/20 transition-all font-serif">
                  Lập Lá Số Tử Vi
                </Button>
              </form>
            </Form>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
