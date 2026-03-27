"use client";

import { ArticleCreate } from "@/components";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";

const ArticleCreatePage = () => {
  const journalId = useAppSelector(getJournalId);

  return <ArticleCreate id={journalId || 0} />;
};

export default ArticleCreatePage;
