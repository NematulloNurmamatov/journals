import { ApplicationStatusAlert } from '../ApplicationStatusAlert';
import { ApplicantInfo } from '../ApplicantInfo';
import { CoAuthorsTable } from '../CoAuthorsTable';
import { ArticleInfo } from '../ArticleInfo';
import { ArticleFiles } from '../ArticleFiles';

export function ApplicationInfoStage() {
    return (
        <div className="space-y-2 md:space-y-4">
            <ApplicationStatusAlert />
            <ApplicantInfo />
            <CoAuthorsTable />
            <ArticleInfo />
            <ArticleFiles />
        </div>
    );
}
