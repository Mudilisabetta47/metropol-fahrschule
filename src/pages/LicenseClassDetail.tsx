import { useParams } from "react-router-dom";
import LicenseClassPage from "@/components/LicenseClassTemplate";
import NotFound from "@/pages/NotFound";
import { getClassBySlug } from "@/data/licenseClassData";

const LicenseClassDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const data = slug ? getClassBySlug(slug) : undefined;

  if (!data) return <NotFound />;

  return <LicenseClassPage data={data} />;
};

export default LicenseClassDetail;
