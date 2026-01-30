function Footer() {
  return (
    <div className="mt-20">
      <div className="text-center">
        <h2 className="text-center text-5xl font-Ovo">Dakshata</h2>

        <div className="w-max flex items-center gap-2 mx-auto">
          <img src="/assets/mail_icon.png" alt="" className="w-5 dark:hidden" />
          <img src="/assets/mail_icon_dark.png" alt="" className="w-5 hidden dark:block" />
          <a href="mailto:dakshata277@gmail.com">dakshata277@gmail.com</a>
        </div>
      </div>
      <div className="text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-3">
        <p>© {new Date().getFullYear()} <a href="https://prebuiltui.com" target="_blank" rel="noopener noreferrer"> • Portfolio</a> </p>
        <ul className="flex items-center gap-10 justify-center mt-4 sm:mt-0">
          <li><a href="https://github.com/Dakshata-R">GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/dakshata-rathinam/">LinkedIn</a></li>
          <li><a href="https://leetcode.com/u/Dakshata_R/">Leetcode</a></li>
        </ul>
      </div>
    </div>
  );
}

export default Footer;