import React from "react";
import StatRow from "./StatRow";

interface ArticleStatisticsProps {
  documentName?: string;
  uploadTime?: string;
  charactersCount?: string;
  sentencesCount?: string;
  fileSize?: string;
  documentNameLink?: string;
}

const ArticleStatistics: React.FC<ArticleStatisticsProps> = ({
  documentName = "Ilmiy ishlar bo‘yicha maqola.docx",
  uploadTime = "28.10.2025 12:48:00",
  charactersCount = "1 207 ta",
  sentencesCount = "2213",
  fileSize = "1 207 ta",
  documentNameLink = "#",
}) => {
  const stats = [
    {
      label: "Hujjat nomi",
      value: (
        <a href={documentNameLink} className="text-blue text-sm font-normal hover:underline">
          {documentName}
        </a>
      ),
    },
    {
      label: "Yuklangan vaqt",
      value: <span className="text-foreground text-sm font-normal">{uploadTime}</span>,
    },
    {
      label: "Belgilar soni",
      value: <span className="text-foreground text-sm font-normal">{charactersCount}</span>,
    },
    {
      label: "Gaplar soni",
      value: <span className="text-foreground text-sm font-normal">{sentencesCount}</span>,
    },
    {
      label: "Fayl hajmi",
      value: <span className="text-foreground text-sm font-normal">{fileSize}</span>,
    },
  ];

  return (
    <div className="mb-4 max-w-[900px]">
      <h2 className="text-foreground mb-4 text-xl font-bold">Hujjat statistikasi</h2>
      <div className="border-border bg-card overflow-hidden rounded-lg border">
        {stats.map((stat, index) => (
          <StatRow
            key={stat.label}
            label={stat.label}
            value={stat.value}
            isOdd={index % 2 === 0}
            isLast={index === stats.length - 1}
          />
        ))}
      </div>
    </div>
  );
};

export default ArticleStatistics;
