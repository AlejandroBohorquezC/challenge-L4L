import type { JSX } from "react";
import { Navigate } from "react-router";

interface Props {
  isAllowed: boolean;
  children: JSX.Element;
}

export default function ProtectedRoute({ isAllowed, children }: Props) {
  if (!isAllowed) return <Navigate to="/login" replace />;
  return children;
}
