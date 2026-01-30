const Footer = () => {
  return (
    <footer className="py-8 border-t border-border bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-muted-foreground">
            © 2024 Emoji Girl. Made with 💖
          </p>
          <p className="font-body text-sm text-muted-foreground">
            All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
