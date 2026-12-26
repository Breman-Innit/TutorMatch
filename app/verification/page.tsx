import type { Metadata } from "next";
import { StudentVerificationForm } from "@/components/site/student-verification-form";

export const metadata: Metadata = {
  title: "Student verification",
  description: "Review the separate email and student identity verification steps for TutorMatch.",
};

export default function VerificationPage() {
  return <StudentVerificationForm />;
}
