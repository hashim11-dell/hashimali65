export default function HomePage() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to Rescue Office</h2>
      <p className="mb-6">
        We provide fast and reliable rescue services to help you in emergencies.
      </p>
      <img
        src="/rescue-team.jpg"
        alt="Rescue Team"
        className="mx-auto rounded-lg shadow-lg"
      />
    </div>
  );
}
