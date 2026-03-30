export default function LoginLoading() {
  return (
    <div className="min-h-screen bg-[#00101A] flex items-center justify-center">
      <div
        className="h-10 w-10 animate-spin rounded-full border-4 border-[#FFEA9E] border-t-transparent"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
