import { ContentBlock } from "@/components/common/ContentBlock";
import { PageWrapper } from "@/components/common/PageWrapper";
import { SkillTag } from "@/components/common/SkillTag";
import { PastExperience } from "@/components/past-experience";
import { Profile } from "@/components/profile";
import { SocialLinks } from "@/components/social-links";
import { useContent, useLanguage } from "@/lib/i18n/LanguageProvider";
import { useEffect } from "react";

const Resume = () => {
  const { profile, skills, ui } = useContent();
  const { locale } = useLanguage();

  useEffect(() => {
    const previousTitle = document.title;
    const printTitle =
      locale === "es" ? "DAVID_RUIZ_LARA_CV_ES" : "DAVID_RUIZ_LARA_CV_EN";

    const handleBeforePrint = () => {
      document.title = printTitle;
    };

    const handleAfterPrint = () => {
      document.title = previousTitle;
    };

    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);

    return () => {
      window.removeEventListener("beforeprint", handleBeforePrint);
      window.removeEventListener("afterprint", handleAfterPrint);
      document.title = previousTitle;
    };
  }, [locale]);

  return (
    <PageWrapper className="flex flex-col lg:flex-row gap-8 relative">
      <div className="w-full lg:w-2/5 lg:min-h-screen">
        <div className="flex flex-col gap-12 print:gap-4 sticky top-12">
          <Profile />
          <ContentBlock title={ui.statement}>
            <p>{profile.statement}</p>
          </ContentBlock>
          <ContentBlock title={ui.skills}>
            <p className="print:hidden flex flex-wrap gap-2">
              {skills.map((skill) => (
                <SkillTag key={skill}>{skill}</SkillTag>
              ))}
            </p>
            <p className="print:block hidden">{skills.join(", ")}</p>
          </ContentBlock>
          <div className="hidden lg:block">
            <SocialLinks />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-12 print:gap-4 w-full lg:w-3/5 lg:min-h-screen">
        <PastExperience />
        <div className="block lg:hidden">
          <SocialLinks />
        </div>
      </div>
    </PageWrapper>
  );
};

export default Resume;
