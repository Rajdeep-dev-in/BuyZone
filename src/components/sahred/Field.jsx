function Field({ label, children }) {
  return (
    <label className="block text-sm font-medium relative">
      <span className="mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}

export default Field