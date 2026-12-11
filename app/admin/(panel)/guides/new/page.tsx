import GuideForm from "../GuideForm";
import { createGuide } from "../actions";

export default function NewGuidePage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold text-navy-900">إضافة دليل سلامة</h1>
      <GuideForm action={createGuide} />
    </div>
  );
}
