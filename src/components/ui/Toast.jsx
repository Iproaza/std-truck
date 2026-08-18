// Toast rendering lives in context/ToastContext.jsx alongside its state.
// This file re-exports the hook so components only need one import path.
export { useToast } from "../../context/ToastContext.jsx";
