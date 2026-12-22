import ResumePreview from '../ResumePreview';

export const metadata = {
  title: "AI/ML Resume | Bhoomika Monthy Rajashekar",
  icons: { icon: "/favicon.svg?v=3", shortcut: "/favicon.ico" },
};

export default function Page() {
  return <ResumePreview title="AI/ML Resume" pdf="/Bhoomika_Rajashekar_AI_ML_Resume.pdf" />;
}
