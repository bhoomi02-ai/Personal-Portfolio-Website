import ResumePreview from '../ResumePreview';

export const metadata = {
  title: "Data Science Resume | Bhoomika Monthy Rajashekar",
  icons: { icon: "/favicon.svg?v=3", shortcut: "/favicon.ico" },
};

export default function Page() {
  return <ResumePreview title="Data Science Resume" pdf="/Bhoomika_Rajashekar_Data_Science_Resume.pdf" />;
}
