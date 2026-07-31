export default function FooterBottom() {
  return (
    <div className="mt-12 border-t border-zinc-800 pt-8 text-center">
      <p className="text-sm text-zinc-500">
        © {new Date().getFullYear()} Paul Osuigwe.
        All rights reserved.
      </p>
    </div>
  );
}