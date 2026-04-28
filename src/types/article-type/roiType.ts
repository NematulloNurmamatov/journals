export interface GetRoiResultResponseType {
  status: number;
  code: number;
  _code: string;
  message: string;
  data: GetRoiResultDataType;
}

export interface GetRoiResultDataType {
  name: Name;
  roi: string;
  percent: number;
  is_own?: boolean;
}

export interface Name {
  en: string;
  ru: string;
  uz: string;
}

export interface ArticleListOnlyNameItem {
  id: number;
  name: string;
}

export interface ArticleListOnlyNameResponse {
  status: number;
  code: number;
  _code: string;
  message: string;
  data: ArticleListOnlyNameItem[];
}
