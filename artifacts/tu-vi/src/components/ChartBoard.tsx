import React from "react";
import { ZiweiChart, Palace, Star } from "@/lib/ziwei/types";
import { BRANCHES, STEMS, PALACE_NAMES_VN, STAR_NAMES_VN, SIHUA_VN, WUXINGJU_VN, BRANCHES_VN } from "@/lib/ziwei/constants";
import { cn } from "@/lib/utils";

interface ChartBoardProps {
  chart: ZiweiChart;
}

export function ChartBoard({ chart }: ChartBoardProps) {
  // Grid layout mapping
  // 5 (Tỵ) -> r1 c1
  // 6 (Ngọ) -> r1 c2
  // 7 (Mùi) -> r1 c3
  // 8 (Thân) -> r1 c4
  // 4 (Thìn) -> r2 c1
  // 9 (Dậu) -> r2 c4
  // 3 (Mão) -> r3 c1
  // 10 (Tuất) -> r3 c4
  // 2 (Dần) -> r4 c1
  // 1 (Sửu) -> r4 c2
  // 0 (Tý) -> r4 c3
  // 11 (Hợi) -> r4 c4

  const gridMap: Record<number, string> = {
    5: "row-start-1 col-start-1",
    6: "row-start-1 col-start-2",
    7: "row-start-1 col-start-3",
    8: "row-start-1 col-start-4",
    4: "row-start-2 col-start-1",
    9: "row-start-2 col-start-4",
    3: "row-start-3 col-start-1",
    10: "row-start-3 col-start-4",
    2: "row-start-4 col-start-1",
    1: "row-start-4 col-start-2",
    0: "row-start-4 col-start-3",
    11: "row-start-4 col-start-4",
  };

  const getPalaceCell = (branch: number) => {
    return chart.palaces.find(p => p.branch === branch);
  };

  const centerArea = (
    <div className="row-start-2 row-end-4 col-start-2 col-end-4 flex flex-col items-center justify-center border border-border p-4 bg-background/50">
      <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-6 tracking-widest text-center uppercase">
        Tử Vi Đẩu Số
      </h2>
      
      <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm md:text-lg">
        <div className="flex flex-col items-center">
          <span className="text-muted-foreground mb-1">Mệnh Cung</span>
          <span className="font-semibold text-foreground">{BRANCHES_VN[chart.mingGongBranch]}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-muted-foreground mb-1">Thân Cung</span>
          <span className="font-semibold text-foreground">{BRANCHES_VN[chart.shenGongBranch]}</span>
        </div>
        <div className="flex flex-col items-center col-span-2">
          <span className="text-muted-foreground mb-1">Cục</span>
          <span className="font-semibold text-primary">{WUXINGJU_VN[chart.wuxingJuName] || chart.wuxingJuName}</span>
        </div>
        {chart.currentDaXianIndex >= 0 && (
          <div className="flex flex-col items-center col-span-2 mt-2">
            <span className="text-muted-foreground mb-1">Đại Hạn Hiện Tại</span>
            <span className="font-semibold text-primary">
              {chart.daXians[chart.currentDaXianIndex]?.palaceName} 
              ({chart.daXians[chart.currentDaXianIndex]?.startAge}-{chart.daXians[chart.currentDaXianIndex]?.endAge})
            </span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-5xl mx-auto border-2 border-primary/50 bg-border gap-px grid grid-cols-4 grid-rows-4 aspect-[4/5] md:aspect-square">
      {Object.keys(gridMap).map(b => {
        const branchIndex = parseInt(b);
        const palace = getPalaceCell(branchIndex);
        if (!palace) return <div key={b} className={cn("bg-card", gridMap[branchIndex])} />;
        return (
          <PalaceCell 
            key={b} 
            palace={palace} 
            className={gridMap[branchIndex]} 
          />
        );
      })}
      {centerArea}
    </div>
  );
}

function PalaceCell({ palace, className }: { palace: Palace, className?: string }) {
  const majorStars = palace.stars.filter(s => s.type === 'major');
  const luckyStars = palace.stars.filter(s => s.type === 'lucky');
  const shaStars = palace.stars.filter(s => s.type === 'sha');
  const minorStars = palace.stars.filter(s => s.type === 'minor');

  const getBrightnessColor = (b?: string) => {
    if (b === 'bright') return 'text-primary drop-shadow-md';
    if (b === 'dim') return 'text-primary/60';
    return 'text-primary/80';
  };

  const getSiHuaColor = (sh?: string) => {
    if (sh === '禄') return 'bg-green-500/20 text-green-600 dark:text-green-400';
    if (sh === '权') return 'bg-blue-500/20 text-blue-600 dark:text-blue-400';
    if (sh === '科') return 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400';
    if (sh === '忌') return 'bg-red-500/20 text-red-600 dark:text-red-400';
    return '';
  };

  return (
    <div className={cn(
      "bg-card p-1 md:p-2 flex flex-col relative overflow-hidden transition-colors hover:bg-muted/30",
      palace.isCurrentDaXian && "ring-2 ring-inset ring-purple-500/50 bg-purple-500/5",
      className
    )}>
      {/* Corner indicators */}
      <div className="absolute top-1 right-1 text-[10px] md:text-xs text-muted-foreground font-mono">
        {palace.daXianAge ? `${palace.daXianAge[0]}-${palace.daXianAge[1]}` : ''}
      </div>

      <div className="flex flex-wrap gap-x-2 gap-y-1 mb-1 items-start min-h-[3rem]">
        {majorStars.map((s, i) => (
          <div key={i} className="flex flex-col items-center">
            <span className={cn("text-xs md:text-base font-bold tracking-tight", getBrightnessColor(s.brightness))}>
              {STAR_NAMES_VN[s.name] || s.name}
            </span>
            {s.siHua && (
              <span className={cn("text-[9px] px-1 rounded-sm mt-0.5", getSiHuaColor(s.siHua))}>
                {SIHUA_VN[s.siHua]}
              </span>
            )}
          </div>
        ))}
        {palace.isEmpty && palace.borrowedStars && (
          <span className="text-[10px] md:text-xs text-muted-foreground italic leading-tight">
            (Mượn: {palace.borrowedStars.map(s => STAR_NAMES_VN[s] || s).join(', ')})
          </span>
        )}
      </div>

      <div className="flex-1 flex flex-col gap-1">
        <div className="flex flex-wrap gap-1">
          {luckyStars.map((s, i) => (
            <span key={i} className="text-[9px] md:text-xs text-sky-600 dark:text-sky-400 whitespace-nowrap">
              {STAR_NAMES_VN[s.name] || s.name}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          {shaStars.map((s, i) => (
            <span key={i} className="text-[9px] md:text-xs text-destructive whitespace-nowrap">
              {STAR_NAMES_VN[s.name] || s.name}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-0.5 opacity-50 mt-auto pt-1 line-clamp-2 overflow-hidden">
          {minorStars.map((s, i) => (
            <span key={i} className="text-[8px] md:text-[10px] whitespace-nowrap">
              {STAR_NAMES_VN[s.name] || s.name}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-2 pt-1 border-t border-border/50 flex justify-between items-end">
        <div className="flex flex-col">
          <span className="text-[10px] md:text-xs text-muted-foreground font-mono">
            {STEMS[palace.stem]}{BRANCHES[palace.branch]}
          </span>
          <div className="flex items-center gap-1">
            <span className="text-xs md:text-sm font-semibold text-foreground">
              {PALACE_NAMES_VN[palace.name] || palace.name}
            </span>
            {palace.isMingGong && (
              <span className="text-[9px] bg-primary text-primary-foreground px-1 rounded-sm">Mệnh</span>
            )}
            {palace.isShenGong && (
              <span className="text-[9px] bg-secondary text-secondary-foreground px-1 rounded-sm">Thân</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
