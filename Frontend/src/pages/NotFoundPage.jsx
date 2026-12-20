import { Link } from "react-router-dom";
import { ArrowIcon, PageIntro } from "../components/shared.jsx";

export default function NotFoundPage() {
  return (
    <div className="inner-page">
      <div className="page-wrap">
        <PageIntro eyebrow="Error 404" title={<>Page <em>not found</em></>} />
        <Link className="folio-button green" to="/">Return home <ArrowIcon /></Link>
      </div>
    </div>
  );
}
