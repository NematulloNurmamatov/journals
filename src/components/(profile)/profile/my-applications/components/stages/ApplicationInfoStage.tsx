import { ApplicationDetailType, ArticleData, CoAuthor } from "@/types";
// import { ApplicationStatusAlert } from "../ApplicationStatusAlert";
import { ApplicantInfo } from "../ApplicantInfo";
import { CoAuthorsTable } from "../CoAuthorsTable";
import { ArticleInfo } from "../ArticleInfo";
import { ArticleFiles } from "../ArticleFiles";

interface ApplicationInfoStageProps {
  applicationDetail: ApplicationDetailType;
}

export function ApplicationInfoStage({ applicationDetail }: ApplicationInfoStageProps) {
  return (
    <div className="space-y-2 md:space-y-4">
      {/* {applicationDetail?.id != null ? (
        <ApplicationStatusAlert applicationId={applicationDetail.id} />
      ) : null} */}
      <ApplicantInfo />
      <CoAuthorsTable coAuthors={applicationDetail?.article?.co_authors as CoAuthor[]} />
      <ArticleInfo article={applicationDetail?.article as unknown as ArticleData} />
      <ArticleFiles article={applicationDetail?.article as unknown as ArticleData} />
    </div>
  );
}
