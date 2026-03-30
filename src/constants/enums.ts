export enum ArticleAccess {
  OPEN = 10,
  CLOSED = -10,
}

export enum ArticleAccessType {
  OPEN = "Ochiq",
  CLOSED = "Yopiq",
}

export const getArticleAccessLabel = (type: number | string): string => {
  const typeMap: Record<string, string> = {
    "10": ArticleAccessType.OPEN,
    "-10": ArticleAccessType.CLOSED,
  };
  return typeMap[type?.toString()] || "-";
};

export enum Language {
  ALL = "",
  UZ = 1,
  RU = 2,
  EN = 3,
}

export enum LanguageType {
  ALL = "Barcha tillar",
  UZ = "O'zbek",
  RU = "Rus",
  EN = "Ingliz",
}

export const getLanguageLabel = (lang: number | string): string => {
  const langMap: Record<string, string> = {
    "": LanguageType.ALL,
    "1": LanguageType.UZ,
    "2": LanguageType.RU,
    "3": LanguageType.EN,
    all: LanguageType.ALL,
  };
  return langMap[lang?.toString().toLowerCase()] || "-";
};

export enum Role {
  USER = "USER",
  ADMIN = "ADMIN",
}

export enum PopularTag {
  TEXNIKA = "texnika",
  MATEMATIKA = "matematika",
  KIMYO = "kimyo",
  AI_TECHNOLOGY = "ai-technology",
  FIZIKA = "fizika",
  BIOLOGIYA = "biologiya",
  INFORMATIKA = "informatika",
  IQTISOD = "iqtisod",
  SPORT = "sport",
  ASTRONOMIYA = "astronomiya",
  SCIENCE = "science",
  INNOVATION = "innovation",
  STARTUP = "startup",
}

export const EducationLevels = {
  O: {
    code: "O",
    label: {
      uz: "O’rta yoki o’rta maxsus",
      ru: "Среднее или среднее специальное",
      en: "Secondary or secondary specialized",
    },
  },
  P: {
    code: "P",
    label: {
      uz: "Professional ta’lim",
      ru: "Профессиональное образование",
      en: "Vocational education",
    },
  },
  B: {
    code: "B",
    label: {
      uz: "Bakalavr",
      ru: "Бакалавриат",
      en: "Bachelor's degree",
    },
  },
  M: {
    code: "M",
    label: {
      uz: "Magistr",
      ru: "Магистратура",
      en: "Master's degree",
    },
  },
  F: {
    code: "F",
    label: {
      uz: "Falsafa doktori",
      ru: "Доктор философии (PhD)",
      en: "Doctor of Philosophy (PhD)",
    },
  },
  D: {
    code: "D",
    label: {
      uz: "Fan Doktori",
      ru: "Доктор наук",
      en: "Doctor of Science",
    },
  },
};

export const educationLevelsArray = Object.values(EducationLevels).map((level) => ({
  code: level.code,
  label: level.label,
}));

const normalizeApostrophe = (str: string) => str.replace(/[''’‘`ʼʻ]/g, "'");

export const getAcademicDegreeCode = (value: string): string => {
  if (!value || typeof value !== "string") return "";

  const rawTrimmed = value.trim();
  const codes = Object.keys(EducationLevels) as (keyof typeof EducationLevels)[];
  if (codes.includes(rawTrimmed as keyof typeof EducationLevels)) return rawTrimmed;

  const trimmed = normalizeApostrophe(rawTrimmed);
  const level = Object.values(EducationLevels).find(
    (l) =>
      normalizeApostrophe(l.label.uz) === trimmed ||
      normalizeApostrophe(l.label.ru) === trimmed ||
      normalizeApostrophe(l.label.en) === trimmed,
  );
  return level ? level.code : rawTrimmed;
};
