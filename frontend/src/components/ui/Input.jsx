function Input({ label = "Input",type = "text", placeholder = null, is_req = false, is_full = false}) {
  return (
    <div className={`flex flex-col gap-1.5 ${is_full ?? "col-span-full"}`}>
      <label className="flex items-center gap-1.25 text-xs font-semibold">
        {label} {is_req ? <span className="text-(--rose)">*</span> : null}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-[11px] border border-(--border) bg-(--surface) px-3 py-2.25 text-[13px] text-(--fg) outline-none transition-colors duration-200 focus:border-(--fg)"
      />
    </div>
  );
}

export default Input;
