export default function Footer() {
  return (
    <footer className="border-t py-8 px-6">
      <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground animate-fade-in" style={{ opacity: 0 }}>
        <p data-testid="text-copyright">
          © {new Date().getFullYear()} William Cheng.
        </p>
      </div>
    </footer>
  );
}
