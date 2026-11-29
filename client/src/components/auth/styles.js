// Static Tailwind utilities; short markers scope descendant/state selectors.
const font =
  "[font-family:inherit] [font-style:inherit] [font-stretch:inherit] [font-variant:inherit]";

export const auth = {
  page: `auth-page [--auth-purple:#7016e8] [--auth-ink:#231735] [--auth-muted:#71677f] relative isolate flex flex-col
    min-h-[100svh] overflow-x-clip overflow-y-clip [background:radial-gradient(ellipse_at_0%_3%,_#eee4ff_0,_transparent_34%),_radial-gradient(ellipse_at_100%_90%,_#ddf8ef_0,_transparent_34%),_#f8f9fc] text-[color:var(--auth-ink)] [font-family:Inter,_ui-sans-serif,_system-ui,_-apple-system,_"Segoe_UI",_sans-serif] text-[16px] leading-[1.5]
    before:rounded-[50%] before:border before:border-solid before:border-[#d6caef] before:absolute before:top-30 before:right-[-74px] before:z-[-1]
    before:w-55 before:h-55 before:[box-shadow:0_0_0_28px_#ffffff55,_0_0_0_29px_#d6caef60] before:content-[""] before:pointer-events-none [&_:is(a,_button,_[tabindex]):focus-visible]:[outline-width:3px] [&_:is(a,_button,_[tabindex]):focus-visible]:[outline-style:solid] [&_:is(a,_button,_[tabindex]):focus-visible]:[outline-color:#7016e8]
    [&_:is(a,_button,_[tabindex]):focus-visible]:[outline-offset:4px]`,
  header: `auth-header px-[clamp(16px,_2vw,_32px)] mx-0 gap-6 w-full flex min-h-[86px] shrink-0
    items-center max-[820.01px]:px-5 max-[820.01px]:min-h-[78px] max-[380.01px]:px-4`,
  surface: `auth-surface py-[clamp(28px,_3vh,_42px)] px-[clamp(24px,_4vw,_64px)] mx-0 gap-[clamp(32px,_6vw,_120px)] w-full flex grow
    shrink basis-[0%] min-h-0 grid-cols-[minmax(0,_1fr)_minmax(0,_1fr)] items-center [background:#ffffff70] max-[1050.01px]:py-[30px] max-[1050.01px]:px-7
    max-[820.01px]:py-[30px] max-[820.01px]:px-6 max-[820.01px]:w-full max-[380.01px]:py-6 max-[380.01px]:px-[18px]`,
  footer: `auth-footer px-4 mx-0 gap-[13px] w-full flex min-h-13 shrink-0
    items-center justify-center flex-wrap mt-auto pt-3 pb-[max(12px,_env(safe-area-inset-bottom))] text-[#83798f] text-[12px]
    [&>span]:gap-[5px] [&>span]:inline-flex [&>span]:items-center [&_svg]:text-[#609b86] max-[820.01px]:gap-2 max-[820.01px]:min-h-12 max-[820.01px]:text-[11px]`,
  brand: `auth-brand inline-flex items-center text-[color:var(--auth-ink)] text-[27px] font-extrabold tracking-[-1.2px] no-underline
    [&>span:last-child]:text-[color:var(--auth-purple)] max-[820.01px]:text-[24px]`,
  brandIcon: `auth-brandIcon rounded-[13px] grid w-[42px] h-[42px] mr-[10px] items-center justify-items-center
    [background:var(--auth-purple)] text-[white] [box-shadow:0_6px_16px_#7016e826] max-[820.01px]:rounded-[11px] max-[820.01px]:w-[37px] max-[820.01px]:h-[37px]`,
  tagline:
    "auth-tagline pl-6 [border-left-width:1px] [border-left-style:solid] [border-left-color:#dcd6e7] text-[color:var(--auth-muted)] text-[13px]",
  backLink: `auth-backLink px-[14px] rounded-[999px] border border-solid border-[#e7e0ef] gap-2 inline-flex
    min-h-[42px] items-center ml-auto [background:#ffffff9c] text-[#5e4f70] text-[14px] no-underline [transition:background_160ms,_color_160ms]
    hover:[background:white] hover:text-[color:var(--auth-purple)] max-[820.01px]:px-[11px] max-[820.01px]:text-[12px] max-[380.01px]:gap-1`,
  columns: `auth-columns mx-auto gap-[clamp(40px,_5vw,_96px)] grid w-full max-w-329 grid-cols-[minmax(0,_0.92fr)_minmax(0,_1.08fr)] items-center
    max-[1050.01px]:gap-8 max-[820.01px]:gap-8 max-[820.01px]:max-w-140 max-[820.01px]:grid-cols-[minmax(0,_1fr)]`,
  registerColumns:
    "auth-registerColumns [&.auth-registerColumns]:gap-[clamp(32px,_4.5vw,_88px)] [&.auth-registerColumns]:max-w-302 [&.auth-registerColumns]:grid-cols-[repeat(2,_minmax(0,_1fr))] max-[1050.01px]:[&.auth-registerColumns]:gap-8 max-[820.01px]:[&.auth-registerColumns]:gap-8 max-[820.01px]:[&.auth-registerColumns]:max-w-140 max-[820.01px]:[&.auth-registerColumns]:grid-cols-[minmax(0,_1fr)]",
  formSide:
    "auth-formSide py-3 w-[min(100%,_560px)] min-w-0 justify-self-center max-[820.01px]:p-0 max-[820.01px]:max-w-130",
  visualSide:
    "auth-visualSide w-full min-w-0 self-center grid items-center max-[820.01px]:hidden",
  footerDot:
    "auth-footerDot rounded-[50%] w-[3px] h-[3px] [background:#b9aec8]",
  showOnMobile: "auth-showOnMobile max-[820.01px]:[&.auth-showOnMobile]:grid",
};

export const carousel = {
  carousel:
    "slide-carousel relative w-[min(100%,_560px)] justify-self-center max-[820.01px]:w-[min(100%,_420px)]",
  viewport: `slide-viewport rounded-[34px] overflow-x-hidden overflow-y-hidden [outline-offset:5px] [touch-action:pan-y_pinch-zoom] cursor-grab select-none
    [-webkit-user-select:none] [-webkit-tap-highlight-color:transparent] [box-shadow:0_16px_32px_-28px_#428b77] [&[data-dragging="true"]]:cursor-grabbing max-[820.01px]:rounded-[28px]`,
  track:
    'slide-track flex w-full [transition:transform_var(--slide-duration)_cubic-bezier(0.22,_1,_0.36,_1)] will-change-transform [&[data-instant="true"]]:[transition:none] motion-reduce:[transition-duration:80ms]',
  slide: `slide-slide grow-0 shrink-0 basis-[100%] min-w-0 [&_img]:block [&_img]:w-full [&_img]:h-auto
    [&_img]:pointer-events-none [&_img]:[-webkit-user-drag:none]`,
  dots: "slide-dots gap-[2px] absolute top-[69%] left-[50%] flex items-center [transform:translate(-50%,_-50%)]",
  dotButton: `slide-dotButton rounded-[999px] border-0 border-none border-current grid w-[26px] h-11
    items-center justify-items-center [background:transparent] cursor-pointer [&[aria-current="true"]_.slide-dot]:rounded-[999px] [&[aria-current="true"]_.slide-dot]:w-[21px] [&[aria-current="true"]_.slide-dot]:[background:#294a3f] [&:hover_.slide-dot]:[background:#7016e8]`,
  dot: "slide-dot rounded-[50%] w-[7px] h-[7px] [background:#8aaca0] [transition:width_220ms,_background_220ms] motion-reduce:[transition:none]",
};

export const social = {
  section: "social-section mt-[23px]",
  divider: `social-divider gap-[13px] flex items-center text-[#93889f] text-[12px] before:h-[1px] before:grow
    before:shrink before:basis-[0%] before:[background:#ede7f3] before:content-[""] after:h-[1px] after:grow after:shrink after:basis-[0%]
    after:[background:#ede7f3] after:content-[""]`,
  buttons: "social-buttons gap-[10px] grid mt-4",
  button: [
    font,
    `social-button py-[10px] px-4 rounded-[13px] border border-solid border-[#e7dfef] gap-[10px]
    flex w-full min-h-12 items-center justify-center [background:white] text-[#524263] text-[14px]
    font-semibold leading-[1.4] disabled:text-[#524263] disabled:opacity-[1] disabled:cursor-default`,
  ].join(" "),
  icon: "social-icon w-[19px] h-[19px] grow-0 shrink-0 basis-auto",
};

export const login = {
  title: `login-title m-0 text-[clamp(36px,_3.8vw,_60px)] font-[780] leading-[1.09] tracking-[-0.045em] text-balance max-[1050.01px]:text-[40px]
    max-[820.01px]:text-[clamp(35px,_7vw,_46px)]`,
  intro:
    "login-intro mx-0 max-w-[42ch] mt-4 mb-0 text-[#71677f] text-[15px] leading-[1.75]",
  form: "login-form gap-5 grid mt-8 max-[820.01px]:mt-[26px]",
  label: "login-label block mb-2 text-[#382c48] text-[14px] font-[650]",
  field: `login-field px-[15px] rounded-[13px] border border-solid border-[#e1d8ed] gap-3 flex
    min-h-[55px] items-center [background:#fdfbff] [transition:border-color_160ms,_box-shadow_160ms] focus-within:border-[#8a44e7] focus-within:[box-shadow:0_0_0_4px_#7016e80d] [&:has([aria-invalid="true"])]:border-[#b42340] [&_input]:py-[14px]
    [&_input]:border-0 [&_input]:border-none [&_input]:border-current [&_input]:w-full [&_input]:min-w-0 [&_input]:grow [&_input]:shrink [&_input]:basis-[0%]
    [&_input]:[outline-style:none] [&_input]:[outline-width:0px] [&_input]:[outline-color:currentColor] [&_input]:[background:transparent] [&_input]:text-[#2c1e3b] [&_input]:[font-family:inherit] [&_input]:text-[15px] [&_input]:[font-style:inherit]
    [&_input]:font-[inherit] [&_input]:[font-stretch:inherit] [&_input]:[font-variant:inherit] [&_input]:leading-[inherit] [&_input::placeholder]:text-[#aa9bb9] [&_input::placeholder]:opacity-[1] max-[820.01px]:[&_input]:text-[16px]`,
  fieldIcon: "login-fieldIcon grow-0 shrink-0 basis-auto text-[#9b84b5]",
  eye: `login-eye rounded-[9px] border-0 border-none border-current grid w-10 h-10
    grow-0 shrink-0 basis-auto items-center justify-items-center mr-[-7px] [background:transparent] text-[#8b739f]
    cursor-pointer hover:[background:#f1e9fb]`,
  error:
    "login-error mx-0 mt-[6px] mb-0 text-[#ad2039] text-[13px] leading-[1.5]",
  submit: [
    font,
    `login-submit rounded-[13px] border-0 border-none border-current gap-[10px] flex min-h-[55px]
    items-center justify-center mt-[3px] [background:linear-gradient(110deg,_#8125f0,_#6509d8)] text-[white] text-[15px] font-[650] leading-[inherit]
    [box-shadow:0_8px_18px_-9px_#7016e873] cursor-pointer [transition:transform_160ms,_box-shadow_160ms] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_10px_22px_-8px_#7016e873] disabled:opacity-[0.65] disabled:cursor-wait`,
  ].join(" "),
  register: `login-register mx-0 mt-[22px] mb-0 text-[#8a7e98] text-[14px] text-center [&_a]:text-[#7016e8]
    [&_a]:font-[650] [&_a]:no-underline [&_a:hover]:underline [&_a:hover]:[text-underline-offset:3px]`,
  feature: `login-feature rounded-[27px] border border-solid border-[#e5f3ed] relative flex w-[min(100%,_660px)]
    min-h-0 flex-col justify-start justify-self-center overflow-x-hidden overflow-y-hidden pt-4 [background:linear-gradient(150deg,_#f3fcf8,_#d2f4e8)]`,
  featureBadge: `login-featureBadge py-2 px-3 rounded-[999px] border border-solid border-[#d3e9df] gap-[7px]
    absolute top-[22px] left-6 z-[1] inline-flex items-center [background:#ffffffed] text-[#43705c]
    text-[11px] font-semibold max-[1050.01px]:top-[15px] max-[1050.01px]:left-4`,
  illustration: `login-illustration block w-full h-auto max-h-105 mt-11 mb-0 object-contain
    [mix-blend-mode:multiply]`,
  featureCopy: `login-featureCopy px-[clamp(24px,_3vw,_40px)] gap-[18px] relative flex [align-items:end] justify-between pt-7
    pb-8 text-[#204b3e] before:rounded-[999px] before:absolute before:top-[3px] before:left-[clamp(24px,_3vw,_44px)] before:w-[34px] before:h-[3px]
    before:[background:#73b99e] before:content-[""] [&_h2]:m-0 [&_h2]:max-w-[16ch] [&_h2]:text-[clamp(25px,_2.6vw,_40px)] [&_h2]:font-[750] [&_h2]:leading-[1.16] [&_h2]:tracking-[-0.04em]
    [&_h2]:text-balance [&_p]:mx-0 [&_p]:max-w-[38ch] [&_p]:mt-[13px] [&_p]:mb-0 [&_p]:text-[#5e8274] [&_p]:text-[14px] [&_p]:leading-[1.65]
    max-[1050.01px]:px-6 max-[1050.01px]:pt-[25px] max-[1050.01px]:pb-[30px] max-[1050.01px]:[&_h2]:text-[29px]`,
  featureArrow: `login-featureArrow rounded-[50%] border border-solid border-[#badfd0] grid w-[43px] h-[43px]
    grow-0 shrink-0 basis-auto items-center justify-items-center text-[#4e876d]`,
};

export const register = {
  title:
    "reg-title m-0 text-[clamp(30px,_2.8vw,_43px)] font-[760] leading-[1.18] tracking-[-0.04em] max-[1050.01px]:text-[32px] max-[820.01px]:text-[clamp(28px,_6vw,_36px)]",
  intro:
    "reg-intro mx-0 max-w-[45ch] mt-[13px] mb-[23px] text-[#71677f] text-[14px] leading-[1.75]",
  form: "reg-form gap-[13px] grid",
  field: `reg-field px-[14px] rounded-[12px] border border-solid border-[#e1d8ed] gap-[11px] flex
    min-h-13 items-center [background:#fdfbff] text-[#9b84b5] [transition:border-color_160ms,_box-shadow_160ms] focus-within:border-[#8a44e7] focus-within:[box-shadow:0_0_0_4px_#7016e80d] [&:has([aria-invalid="true"])]:border-[#b42340]
    [&>svg]:grow-0 [&>svg]:shrink-0 [&>svg]:basis-auto [&_input]:py-[13px] [&_input]:border-0 [&_input]:border-none [&_input]:border-current [&_input]:w-full
    [&_input]:min-w-0 [&_input]:grow [&_input]:shrink [&_input]:basis-[0%] [&_input]:[outline-style:none] [&_input]:[outline-width:0px] [&_input]:[outline-color:currentColor] [&_input]:[background:transparent]
    [&_input]:text-[#2c1e3b] [&_input]:[font-family:inherit] [&_input]:text-[15px] [&_input]:[font-style:inherit] [&_input]:font-[inherit] [&_input]:[font-stretch:inherit] [&_input]:[font-variant:inherit] [&_input]:leading-[inherit]
    [&_input::placeholder]:text-[#9a89ac] [&_input::placeholder]:opacity-[1] max-[820.01px]:[&_input]:text-[16px]`,
  eye: `reg-eye rounded-[9px] border-0 border-none border-current grid w-10 h-10
    grow-0 shrink-0 basis-auto mr-[-8px] items-center justify-items-center [background:transparent] text-[#8b739f]
    cursor-pointer hover:[background:#f1e9fb]`,
  error:
    "reg-error mx-0 mt-[5px] mb-0 text-[#ad2039] text-[13px] leading-[1.4]",
  roleGroup: `reg-roleGroup p-0 mx-0 border-0 border-none border-current min-w-0 mt-[2px]
    mb-0 [&_legend]:mb-2 [&_legend]:text-[#59486d] [&_legend]:text-[13px] [&_legend]:font-semibold`,
  roleOptions:
    "reg-roleOptions gap-3 grid grid-cols-[repeat(2,_minmax(0,_1fr))] max-[1050.01px]:gap-2",
  roleOption: `reg-roleOption rounded-[12px] border border-solid border-[#e1d8ed] relative [background:white] text-[#7f6b94]
    cursor-pointer [transition:border-color_160ms,_background_160ms] [&_input]:absolute [&_input]:w-[1px] [&_input]:h-[1px] [&_input]:opacity-[0] [&>span]:p-[6px] [&>span]:gap-2
    [&>span]:flex [&>span]:min-h-[46px] [&>span]:items-center [&>span]:justify-center [&>span]:text-[13px] [&>span]:font-[550] [&:has(input:checked)]:border-[#af7ce9] [&:has(input:checked)]:[background:#f3e9ff]
    [&:has(input:checked)]:text-[#7525ce] [&:has(input:focus-visible)]:[outline-width:3px] [&:has(input:focus-visible)]:[outline-style:solid] [&:has(input:focus-visible)]:[outline-color:#7016e8] [&:has(input:focus-visible)]:[outline-offset:3px] max-[1050.01px]:[&>span]:gap-[5px] max-[1050.01px]:[&>span]:text-[12px]`,
  consentBox: `reg-consentBox py-[14px] px-4 rounded-[16px] border border-solid border-[transparent] gap-[10px]
    grid grid-cols-[18px_minmax(0,_1fr)] [align-items:start] [background:#f1f3f7] text-[#6f6680] text-[12px] leading-[1.8] cursor-pointer
    [&_input]:mx-0 [&_input]:w-[18px] [&_input]:h-[18px] [&_input]:mt-[3px] [&_input]:mb-0 [&_input]:[accent-color:#7016e8] [&_input]:cursor-pointer [&_input:focus-visible]:[outline-width:3px]
    [&_input:focus-visible]:[outline-style:solid] [&_input:focus-visible]:[outline-color:#7016e8] [&_input:focus-visible]:[outline-offset:3px] [&:has([aria-invalid="true"])]:border-[#dba3ad]`,
  policyLabel:
    "reg-policyLabel text-[#60407f] underline [text-underline-offset:2px]",
  requiredNote: "reg-requiredNote whitespace-nowrap",
  submit: [
    font,
    `reg-submit rounded-[13px] border-0 border-none border-current gap-[10px] flex min-h-[53px]
    items-center justify-center mt-[2px] [background:linear-gradient(110deg,_#8125f0,_#6509d8)] text-[white] text-[15px] font-[650] leading-[inherit]
    [box-shadow:0_8px_18px_-9px_#7016e873] cursor-pointer [transition:transform_160ms,_box-shadow_160ms] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_10px_22px_-8px_#7016e873] disabled:cursor-wait disabled:opacity-[0.65]`,
  ].join(" "),
  loginLink: `reg-loginLink mx-0 mt-5 mb-0 text-[#8a7e98] text-[14px] text-center [&_a]:text-[#7016e8]
    [&_a]:font-[650] [&_a]:no-underline [&_a:hover]:underline [&_a:hover]:[text-underline-offset:3px]`,
  srOnly: `reg-srOnly p-0 border-0 border-none border-current absolute w-[1px] h-[1px]
    overflow-x-hidden overflow-y-hidden [clip:rect(0,_0,_0,_0)] whitespace-nowrap`,
};
