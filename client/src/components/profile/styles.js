const font =
  "[font-family:inherit] [font-style:inherit] [font-stretch:inherit] [font-variant:inherit]";

export const crop = {
  body: `crop-body flex items-center flex-col [&_:is(button,_input):focus-visible]:[outline-width:2px] [&_:is(button,_input):focus-visible]:[outline-style:solid] [&_:is(button,_input):focus-visible]:[outline-color:#6d9c58] [&_:is(button,_input):focus-visible]:[outline-offset:3px]
    motion-reduce:[&_*]:[transition:none]! motion-reduce:[&_*]:animate-none!`,
  identity: `crop-identity gap-[13px] flex w-full max-w-[390px] items-center mb-5 [&>div]:min-w-0
    [&_strong]:block [&_strong]:text-[#181818] [&_strong]:text-[15px] [&_strong]:font-semibold [&_strong]:[overflow-wrap:anywhere] [&_div>span]:block [&_div>span]:mt-1 [&_div>span]:text-[#707070]
    [&_div>span]:text-[12px] [&_div>span]:leading-[1.6] max-[480.01px]:mb-[17px] max-[480.01px]:[&_div>span]:text-[11px]`,
  currentAvatar: `crop-currentAvatar rounded-[50%] border border-solid border-[#dfe4eb] grid w-13 h-13
    shrink-0 items-center justify-items-center overflow-x-hidden overflow-y-hidden [background:#edf0f4] text-[#46515f] text-[18px]
    font-semibold [box-shadow:0_0_0_3px_#fff,_0_0_0_5px_#f0f2f5]`,
  fileInput: "crop-fileInput hidden",
  crop: `crop-crop rounded-[24px] border border-solid border-[#dfe4eb] relative w-70 max-w-full
    shrink-0 aspect-square overflow-x-hidden overflow-y-hidden [background:#f7f8fa] [touch-action:none] [outline-style:none] [outline-width:medium]
    [outline-color:currentColor] focus-visible:[box-shadow:0_0_0_3px_#79a967]`,
  hasImage:
    "crop-hasImage [&.crop-hasImage]:border-[#252525] [&.crop-hasImage]:[background:#111] [&.crop-hasImage]:cursor-grab [&.crop-moving]:cursor-grabbing",
  moving:
    "crop-moving [&_.crop-imageLayer]:[transition:none] [&_.crop-grid]:opacity-[1]",
  imageLayer: `crop-imageLayer absolute top-0 right-0 bottom-0 left-0 [transform-origin:50%_50%] pointer-events-none
    [transition:transform_.5s_cubic-bezier(.34,1.45,.64,1)] [&_img]:absolute [&_img]:top-[50%] [&_img]:left-[50%] [&_img]:max-w-none [&_img]:[transform:translate(-50%,_-50%)] [&_img]:select-none`,
  shade:
    "crop-shade absolute top-0 right-0 bottom-0 left-0 [background:radial-gradient(circle_closest-side_at_50%_50%,_transparent_85.3%,_#0806109e_85.8%)] pointer-events-none",
  ring: `crop-ring rounded-[50%] absolute top-[7.142857%] right-[7.142857%] bottom-[7.142857%] left-[7.142857%] [box-shadow:inset_0_0_0_2px_#ffffffd9]
    pointer-events-none`,
  grid: `crop-grid rounded-[50%] absolute top-[7.142857%] right-[7.142857%] bottom-[7.142857%] left-[7.142857%] overflow-x-hidden
    overflow-y-hidden opacity-[0] pointer-events-none [transition:opacity_.25s] [background:linear-gradient(90deg,_transparent_calc(33.33%_-_.5px),_#ffffff80_calc(33.33%_-_.5px)_calc(33.33%_+_.5px),_transparent_calc(33.33%_+_.5px)_calc(66.66%_-_.5px),_#ffffff80_calc(66.66%_-_.5px)_calc(66.66%_+_.5px),_transparent_calc(66.66%_+_.5px)),_linear-gradient(0deg,_transparent_calc(33.33%_-_.5px),_#ffffff80_calc(33.33%_-_.5px)_calc(33.33%_+_.5px),_transparent_calc(33.33%_+_.5px)_calc(66.66%_-_.5px),_#ffffff80_calc(66.66%_-_.5px)_calc(66.66%_+_.5px),_transparent_calc(66.66%_+_.5px))]`,
  uploadPrompt: [
    font,
    `crop-uploadPrompt p-5 rounded-[inherit] border-0 border-none border-current gap-3 flex
    w-full h-full items-center justify-center flex-col [background:transparent] text-[#376c29] [font-size:inherit]
    font-[inherit] leading-[inherit] cursor-pointer [&_strong]:text-[#181818] [&_strong]:text-[14px] [&_strong]:font-[550] [&_span]:text-[#777] [&_span]:text-[11px]
    hover:[background:#eef0f4]`,
  ].join(" "),
  processing: `crop-processing gap-[10px] absolute z-[2] top-0 right-0 bottom-0 left-0
    flex items-center justify-center [background:#0008] text-[#fff] text-[13px]`,
  tools: `crop-tools gap-[10px] flex w-70 max-w-full items-center mt-[14px] text-[#858585]
    [&>svg]:shrink-0 [&>input]:w-0 [&>input]:min-w-0 [&>input]:h-7 [&>input]:grow [&>input]:shrink [&>input]:basis-[0%] [&>input]:appearance-none
    [&>input]:[background:transparent] [&>input]:cursor-pointer [&>input::-webkit-slider-runnable-track]:rounded-[4px] [&>input::-webkit-slider-runnable-track]:h-[5px] [&>input::-webkit-slider-runnable-track]:[background:linear-gradient(90deg,_#108a00_var(--zoom-fill),_#e6e8e1_var(--zoom-fill))] [&>input::-moz-range-track]:rounded-[4px] [&>input::-moz-range-track]:h-[5px] [&>input::-moz-range-track]:[background:linear-gradient(90deg,_#108a00_var(--zoom-fill),_#e6e8e1_var(--zoom-fill))]
    [&>input::-webkit-slider-thumb]:rounded-[50%] [&>input::-webkit-slider-thumb]:border [&>input::-webkit-slider-thumb]:border-solid [&>input::-webkit-slider-thumb]:border-[#e1e6db] [&>input::-webkit-slider-thumb]:w-5 [&>input::-webkit-slider-thumb]:h-5 [&>input::-webkit-slider-thumb]:mt-[-7.5px] [&>input::-webkit-slider-thumb]:appearance-none
    [&>input::-webkit-slider-thumb]:[background:#fff] [&>input::-webkit-slider-thumb]:[box-shadow:0_2px_6px_#0004] [&>input::-webkit-slider-thumb]:[transition:transform_.25s_cubic-bezier(.34,1.45,.64,1)] [&>input::-moz-range-thumb]:rounded-[50%] [&>input::-moz-range-thumb]:border [&>input::-moz-range-thumb]:border-solid [&>input::-moz-range-thumb]:border-[#e1e6db] [&>input::-moz-range-thumb]:w-5
    [&>input::-moz-range-thumb]:h-5 [&>input::-moz-range-thumb]:[background:#fff] [&>input::-moz-range-thumb]:[box-shadow:0_2px_6px_#0004] [&>input:active::-webkit-slider-thumb]:[transform:scale(1.2)] [&>input:disabled]:opacity-[.4] [&>input:disabled]:cursor-default [&>button]:p-0 [&>button]:rounded-[12px]
    [&>button]:border-0 [&>button]:border-none [&>button]:border-current [&>button]:grid [&>button]:w-10 [&>button]:h-10 [&>button]:shrink-0 [&>button]:items-center
    [&>button]:justify-items-center [&>button]:[background:#eef0f4] [&>button]:text-[#333] [&>button]:cursor-pointer [&>button]:[transition:transform_.3s_cubic-bezier(.34,1.45,.64,1)] [&>button:active]:[transform:scale(.9)] [&>button:disabled]:opacity-[.35] [&>button:disabled]:cursor-default`,
  hint: `crop-hint mx-0 max-w-100 mt-[15px] mb-0 text-[#777] text-[11px] leading-[1.85]
    text-center max-[480.01px]:text-[10px]`,
  anotherPhoto: [
    font,
    `crop-anotherPhoto p-0 border-0 border-none border-current gap-[7px] inline-flex items-center
    mt-[14px] [background:transparent] text-[#39792c] text-[12px] font-[inherit] leading-[inherit] cursor-pointer disabled:opacity-[.4]
    disabled:cursor-wait`,
  ].join(" "),
  footer:
    "crop-footer flex-wrap max-[480.01px]:[&_.crop-remove]:w-full max-[480.01px]:[&_.crop-remove]:justify-start motion-reduce:[&_*]:[transition:none]! motion-reduce:[&_*]:animate-none!",
  remove: [
    font,
    `crop-remove p-0 border-0 border-none border-current gap-[6px] inline-flex min-h-9
    items-center mr-auto [background:transparent] text-[#a73131] text-[11px] font-[inherit] leading-[inherit] cursor-pointer
    disabled:opacity-[.4] disabled:cursor-wait`,
  ].join(" "),
};

export const banner = {
  banner: `bn-banner rounded-[18px] border border-solid border-[#d8e4d0] [--banner-ink:#173b29] [--banner-page:#e8efdf] [--banner-loader:#18392b]
    [--banner-loader-ink:#edf7e5] relative overflow-x-hidden overflow-y-hidden [background:var(--banner-page)] text-[color:var(--banner-ink)] dark:[--banner-loader:#10251b] dark:[--banner-loader-ink:#eff9e8]
    motion-reduce:[&_*]:[transition:none]! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*::before]:[transition:none]! motion-reduce:[&_*::before]:animate-none! motion-reduce:[&_*::after]:[transition:none]! motion-reduce:[&_*::after]:animate-none!`,
  site: `bn-site p-[22px] [&_[data-reveal]]:opacity-[0] [&_[data-reveal]]:[transform:translateY(16px)] [&_[data-reveal]]:[transition:opacity_.6s,_transform_.8s_cubic-bezier(.2,.8,.2,1)] [&_[data-reveal]]:[transition-delay:.15s] [&_.bn-art[data-reveal]]:[transform:scale(1.08)] [&_.bn-art[data-reveal]]:[clip-path:inset(12%_8%_12%_8%_round_14px)]
    [&_.bn-art[data-reveal]]:[transition:opacity_.6s,_transform_1.2s_cubic-bezier(.2,.8,.2,1),_clip-path_1.1s_cubic-bezier(.2,.8,.2,1)] [&_.bn-art[data-reveal]]:[transition-delay:.25s] [&_.bn-copy[data-reveal]]:[transition-delay:.45s] [&_.bn-bottom[data-reveal]]:[transition-delay:.6s]`,
  bannerLabel: `bn-bannerLabel gap-[5px] flex items-center justify-between text-[#444444] text-[9px] font-[650]
    tracking-[1px]`,
  art: `bn-art mx-[-22px] relative grid h-[210px] overflow-x-hidden overflow-y-hidden items-center
    justify-items-center`,
  orbit:
    "bn-orbit rounded-[50%] border border-solid border-[#cadbbd] absolute w-45 h-45",
  orbitSecond:
    "bn-orbitSecond rounded-[50%] border border-solid border-[#d8e4cc] absolute w-57 h-57",
  document: `bn-document p-[17px] rounded-[10px] border border-solid border-[#cfddc6] relative flex
    w-25 h-[125px] flex-col items-start [background:#fffef6] [box-shadow:6px_9px_0_#d2dfc6] [transform:rotate(-9deg)] [&>i]:w-full
    [&>i]:h-[3px] [&>i]:mt-[6px] [&>i]:[background:#dce6d4] [&>i:nth-of-type(2)]:w-[74%] [&>i:nth-of-type(3)]:w-[55%]`,
  docIcon: `bn-docIcon rounded-[9px] grid w-[41px] h-[41px] items-center justify-items-center mb-[9px]
    [background:#e4efd9] text-[#315f2e]`,
  checked: `bn-checked rounded-[50%] [border-width:3px] border-solid border-[#e8efdf] absolute right-[-12px] bottom-[13px]
    grid w-[31px] h-[31px] items-center justify-items-center [background:#477c30] text-[#fff]`,
  floatIcon: `bn-floatIcon rounded-[13px] border border-solid border-[#d2ddc8] absolute grid items-center
    justify-items-center [background:#f9fbee] text-[#42683c] [box-shadow:0_5px_12px_#38582a09] top-[26px] right-7 w-[45px] h-[45px]
    [transform:rotate(12deg)]`,
  smallIcon: `bn-smallIcon rounded-[50%] border border-solid border-[#d2ddc8] absolute grid items-center
    justify-items-center [background:#f9fbee] text-[#42683c] [box-shadow:0_5px_12px_#38582a09] left-[23px] bottom-[26px] w-[35px] h-[35px]`,
  spark: "bn-spark absolute top-[35px] left-[30px] text-[#68954c] text-[22px]",
  copy: `bn-copy [&_h2]:m-0 [&_h2]:text-[#181818] [&_h2]:text-[28px] [&_h2]:font-[550] [&_h2]:leading-[1.18] [&_h2]:tracking-[-1px] [&_p]:mx-0
    [&_p]:mt-[14px] [&_p]:mb-5 [&_p]:text-[#444444] [&_p]:text-[13px] [&_p]:leading-[1.8] [&_a]:p-[10px] [&_a]:rounded-[999px] [&_a]:border
    [&_a]:border-solid [&_a]:border-[#b0c89e] [&_a]:gap-2 [&_a]:flex [&_a]:min-h-[42px] [&_a]:items-center [&_a]:justify-center [&_a]:text-[#30572b]
    [&_a]:text-[12px] [&_a]:font-[550] [&_a]:text-center [&_a]:no-underline [&_a:hover]:[background:#dae8cf] [&_a:focus-visible]:[outline-width:3px] [&_a:focus-visible]:[outline-style:solid] [&_a:focus-visible]:[outline-color:#568748]
    [&_a:focus-visible]:[outline-offset:3px]`,
  bottom: `bn-bottom mx-0 gap-[6px] flex items-start mt-[25px] mb-0 pt-[17px]
    [border-top-width:1px] [border-top-style:solid] [border-top-color:#ccdcbf] text-[#444444] text-[10px] leading-[1.6] [&_svg]:shrink-0`,
  open: "bn-open [&_.bn-site_[data-reveal]]:opacity-[1] [&_.bn-site_[data-reveal]]:transform-none [&_.bn-site_[data-reveal]]:[clip-path:inset(0_0_0_0_round_14px)] [&_.bn-halfTop]:[transform:translateY(-101%)] [&_.bn-halfBottom]:[transform:translateY(101%)] [&_.bn-counter]:opacity-[0] [&_.bn-loadingBrand]:opacity-[0]",
  loader:
    "bn-loader absolute z-[2] top-0 right-0 bottom-0 left-0 pointer-events-none",
  halfTop:
    "bn-halfTop absolute right-0 left-0 h-[50.5%] [background:var(--banner-loader)] [transition:transform_.9s_cubic-bezier(.76,0,.24,1)] top-0",
  halfBottom:
    "bn-halfBottom absolute right-0 left-0 h-[50.5%] [background:var(--banner-loader)] [transition:transform_.9s_cubic-bezier(.76,0,.24,1)] bottom-0",
  loadingBrand:
    "bn-loadingBrand absolute top-[22px] left-[22px] text-[color:var(--banner-loader-ink)] text-[20px] font-bold [transition:opacity_.3s]",
  counter: `bn-counter absolute right-[22px] bottom-[30px] left-[22px] text-[color:var(--banner-loader-ink)] [transition:opacity_.3s] [&_small]:block
    [&_small]:mb-3 [&_small]:text-[#a8c1a4] [&_small]:text-[11px] [&>div]:text-[72px] [&>div]:font-[550] [&>div]:leading-[.9] [&>div]:tracking-[-4px] [&>div]:tabular-nums
    [&_i]:ml-[2px] [&_i]:text-[24px] [&_i]:not-italic [&_i]:[vertical-align:top] [&_i]:tracking-[-1px] [&_.bn-bar_i]:ml-0`,
  bar: `bn-bar block h-[2px] mt-[17px] [background:#edf7e52e] [&_i]:m-0 [&_i]:block [&_i]:h-full
    [&_i]:[background:var(--banner-loader-ink)]`,
};

export const layout = {
  page: `pf-page @container/profile-page p-0 [--accent:#108a00] [--ink:#181818] [--muted:#676767] text-[color:var(--ink)] [font-family:Inter,_ui-sans-serif,_system-ui,_-apple-system,_'Segoe_UI',_sans-serif] [&_:is(a,_button):focus-visible]:[outline-width:3px]
    [&_:is(a,_button):focus-visible]:[outline-style:solid] [&_:is(a,_button):focus-visible]:[outline-color:#76ae68] [&_:is(a,_button):focus-visible]:[outline-offset:4px] max-[760.01px]:pt-0 motion-reduce:[&_*]:[transition:none]`,
  identity: `pf-identity gap-[22px] flex items-center min-w-0 max-[1390.01px]:gap-[17px] max-[980.01px]:gap-[17px] @max-[700px]/profile:gap-[15px]
    @max-[700px]/profile:w-full`,
  location: `pf-location gap-[6px] flex items-start text-[#444444] text-[13px] leading-[1.6] [&_svg]:shrink-0
    [&_svg]:mt-[2px] [&_.ui-editButton]:border-[transparent] [&_.ui-editButton]:w-[23px] [&_.ui-editButton]:h-[23px] [&_.ui-editButton]:mt-[-2px] [&_.ui-editButton]:mr-0 [&_.ui-editButton]:mb-0 [&_.ui-editButton]:ml-[2px]
    [&_.ui-editButton_svg]:m-0 [&_.ui-editButton_svg]:w-3 @max-[700px]/profile:text-[11px]`,
  headerActions: `pf-headerActions gap-[13px] flex items-end shrink-0 flex-col max-[980.01px]:[&_.ui-primaryButton]:px-[17px] max-[980.01px]:[&_.ui-primaryButton]:text-[12px]
    @max-[700px]/profile:w-full @max-[700px]/profile:items-start @max-[700px]/profile:flex-row @max-[700px]/profile:flex-wrap @max-[700px]/profile:gap-y-3 @max-[700px]/profile:gap-x-4 @max-[700px]/profile:[&_.ui-primaryButton]:min-h-[43px] @max-[700px]/profile:[&_.ui-primaryButton]:text-[13px]`,
  headerLink: `pf-headerLink gap-[7px] flex items-center text-[#5e6775] text-[12px] no-underline hover:text-[#108a00]
    @max-[700px]/profile:min-h-[42px] @max-[700px]/profile:text-[11px]`,
  sectionHeading: `pf-sectionHeading gap-4 flex items-start justify-between [&_h2]:m-0 [&_h2]:gap-[10px] [&_h2]:text-[#181818]
    [&_h2]:text-[21px] [&_h2]:font-[550] [&_h2]:tracking-[-.4px] [&_h2]:leading-[1.5] [&_h2]:flex [&_h2]:items-center [&_h2_svg]:shrink-0 [&_h2_svg]:text-[#6b7280]
    [&_h2_svg]:[stroke-width:1.5] @max-[700px]/profile:[&_h2]:text-[18px]`,
  contactRow: `pf-contactRow gap-[10px] flex items-start mt-[15px] text-[#444444] text-[13px] leading-[1.65]
    [&_svg]:shrink-0 [&_svg]:mt-[2px] [&_svg]:text-[#6b7280] [&_span]:min-w-0 [&_span]:[overflow-wrap:anywhere]`,
  companyFacts: `pf-companyFacts [&_p]:gap-[9px] [&_p]:flex [&_p]:items-start [&_p]:mt-[14px] [&_p]:text-[#444444] [&_p]:text-[13px] [&_p]:leading-[1.7]
    [&_p]:[overflow-wrap:anywhere] [&_svg]:shrink-0 [&_svg]:mt-[3px] [&_svg]:text-[#6b7280]`,
  completionTitle:
    "pf-completionTitle gap-[10px] flex items-center justify-between [&>span]:text-[#181818] [&>span]:text-[13px] [&>span]:font-semibold",
  textButton: `pf-textButton p-0 [border-width:medium] border-none border-current gap-[6px] inline-flex items-center
    mt-[14px] [background:transparent] text-[#108a00] text-[13px] font-[550] text-left cursor-pointer hover:text-[#245d20]
    hover:underline hover:[text-underline-offset:3px]`,
  profileFooter: `pf-profileFooter py-5 px-[30px] gap-3 flex items-center flex-wrap justify-between
    [&_p]:m-0 [&_p]:text-[#686868] [&_p]:text-[11px] [&_p]:leading-[1.7] [&_button]:p-0 [&_button]:border-0 [&_button]:border-none [&_button]:border-current
    [&_button]:gap-[5px] [&_button]:inline-flex [&_button]:items-center [&_button]:[background:transparent] [&_button]:text-[#686868] [&_button]:text-[11px] [&_button]:cursor-pointer [&_button:hover]:text-[#181818]
    max-[980.01px]:py-5 max-[980.01px]:px-[25px] @max-[700px]/profile:py-[19px] @max-[700px]/profile:px-5`,
  profileCard: `pf-profileCard @container/profile rounded-[19px] border border-solid border-[#e2e6ec] overflow-x-hidden overflow-y-hidden [background:#fff]
    min-w-0 max-[480.01px]:rounded-[14px]`,
  profileHeader: `pf-profileHeader p-[30px] gap-6 flex items-center justify-between [border-bottom-width:1px] [border-bottom-style:solid]
    [border-bottom-color:#e2e6ec] max-[1390.01px]:p-[25px] max-[1390.01px]:gap-[18px] max-[980.01px]:p-[26px] max-[980.01px]:gap-5 @max-[700px]/profile:py-[23px] @max-[700px]/profile:px-5 @max-[700px]/profile:items-start
    @max-[700px]/profile:flex-col`,
  avatarButton:
    "pf-avatarButton p-0 [font-family:inherit] cursor-pointer [transition:box-shadow_.2s] hover:[box-shadow:0_0_0_4px_#e8f1e1]",
  identityText: `pf-identityText min-w-0 [&_h1]:mx-0 [&_h1]:mt-[6px] [&_h1]:mb-[9px] [&_h1]:[overflow-wrap:anywhere] [&_h1]:text-[clamp(25px,_2vw,_35px)] [&_h1]:font-semibold
    [&_h1]:tracking-[-1px] [&_h1]:leading-[1.3] max-[980.01px]:[&_h1]:text-[25px] @max-[700px]/profile:[&_h1]:text-[24px]`,
  profileColumns:
    "pf-profileColumns grid grid-cols-[265px_minmax(0,_1fr)] max-[1390.01px]:grid-cols-[230px_minmax(0,_1fr)] max-[980.01px]:grid-cols-[240px_minmax(0,_1fr)] @max-[700px]/profile:flex @max-[700px]/profile:flex-col",
  sidebar: `pf-sidebar py-7 px-[23px] min-w-0 [border-right-width:1px] [border-right-style:solid] [border-right-color:#e2e6ec] [background:#fff]
    max-[1390.01px]:py-[25px] max-[1390.01px]:px-5 max-[980.01px]:py-6 max-[980.01px]:px-5 @max-[700px]/profile:py-6 @max-[700px]/profile:px-5 @max-[700px]/profile:gap-[23px] @max-[700px]/profile:grid
    @max-[700px]/profile:grid-cols-[repeat(2,_minmax(0,_1fr))] @max-[700px]/profile:[order:1] @max-[700px]/profile:[border-top-width:1px] @max-[700px]/profile:[border-top-style:solid] @max-[700px]/profile:[border-top-color:#e2e6ec] @max-[700px]/profile:[border-right-width:0] @max-[700px]/profile:[border-right-style:none] @max-[700px]/profile:[border-right-color:currentColor]
    @max-[480px]/profile:gap-[25px] @max-[480px]/profile:grid-cols-[minmax(0,_1fr)]`,
  sideSection: `pf-sideSection pb-[25px] mb-[25px] [border-bottom-width:1px] [border-bottom-style:solid] [border-bottom-color:#e2e6ec] [&_.pf-sectionHeading]:gap-[10px] [&_.pf-sectionHeading]:items-center
    [&_.pf-sectionHeading]:mb-[17px] [&_h2]:text-[14px] [&_h2]:font-semibold [&_h2]:tracking-[-.1px] [&_.pf-sectionHeading_h2]:gap-[7px] [&_.pf-sectionHeading_h2]:text-[14px] [&_.pf-sectionHeading_h2_svg]:w-4 @max-[700px]/profile:pb-0
    @max-[700px]/profile:mb-0 @max-[700px]/profile:[border-bottom-width:0] @max-[700px]/profile:[border-bottom-style:none] @max-[700px]/profile:[border-bottom-color:currentColor] [&_.pf-sectionHeading_h2]:font-[550] [&_.pf-sectionHeading_h2]:tracking-[-.1px]`,
  contactName: `pf-contactName mx-0 mt-0 mb-4 text-[#181818] text-[14px] font-[550] [&_span]:block
    [&_span]:mt-[3px] [&_span]:text-[#686868] [&_span]:text-[12px] [&_span]:font-normal`,
  education: `pf-education gap-[10px] flex items-start [&>div]:min-w-0 [&_h3]:m-0 [&_h3]:[overflow-wrap:anywhere] [&_h3]:text-[#181818]
    [&_h3]:text-[13px] [&_h3]:font-semibold [&_h3]:leading-[1.8] [&_p]:my-[5px] [&_p]:mx-0 [&_p]:text-[#444444] [&_p]:text-[13px] [&_p]:leading-[1.65]
    [&_small]:text-[#686868] [&_small]:text-[12px]`,
  educationIcon: `pf-educationIcon rounded-[8px] border border-solid border-[#e2e6ec] grid w-8 h-8
    shrink-0 items-center justify-items-center [background:#f7f8fa] text-[#444444]`,
  completion: `pf-completion p-[17px] rounded-[12px] border border-solid border-[#e2e6ec] [background:#f7f8fa] [&_h3]:m-0
    [&_h3]:text-[#181818] [&_h3]:text-[13px] [&_h3]:font-semibold [&_progress]:my-[13px] [&_progress]:mx-0 [&_progress]:rounded-[9px] [&_progress]:border-0 [&_progress]:border-none
    [&_progress]:border-current [&_progress]:block [&_progress]:w-full [&_progress]:h-[5px] [&_progress]:overflow-x-hidden [&_progress]:overflow-y-hidden [&_progress]:appearance-none [&_progress]:[background:#e2e6ec]
    [&_progress::-webkit-progress-bar]:rounded-[9px] [&_progress::-webkit-progress-bar]:[background:#e2e6ec] [&_progress::-webkit-progress-value]:rounded-[9px] [&_progress::-webkit-progress-value]:[background:#108a00] [&_progress::-moz-progress-bar]:rounded-[9px] [&_progress::-moz-progress-bar]:[background:#108a00] [&_p]:m-0 [&_p]:text-[#5e6775]
    [&_p]:text-[12px] [&_p]:leading-[1.85] [&_ul]:p-0 [&_ul]:mx-0 [&_ul]:mt-[13px] [&_ul]:mb-0 [&_ul]:list-none [&_li+li]:mt-[9px]
    [&_li_button]:p-0 [&_li_button]:[border-width:medium] [&_li_button]:border-none [&_li_button]:border-current [&_li_button]:gap-[7px] [&_li_button]:flex [&_li_button]:w-full [&_li_button]:items-center
    [&_li_button]:[background:transparent] [&_li_button]:text-[#108a00] [&_li_button]:text-left [&_li_button]:text-[12px] [&_li_button]:cursor-pointer [&_li_button>svg]:ml-auto @max-[700px]/profile:col-span-full`,
  addMark: `pf-addMark rounded-[50%] border border-solid border-[#e2e6ec] grid w-[15px] h-[15px]
    shrink-0 items-center justify-items-center text-[11px] leading-[1]`,
  sideNote: `pf-sideNote mt-[27px] [&>span]:text-[#686868] [&>span]:text-[10px] [&>span]:font-semibold [&>span]:tracking-[.6px] [&>span]:uppercase [&_p]:mx-0
    [&_p]:mt-[9px] [&_p]:mb-0 [&_p]:text-[#686868] [&_p]:text-[11px] [&_p]:leading-[1.9] @max-[700px]/profile:hidden`,
  mainContent: "pf-mainContent min-w-0 @max-[700px]/profile:[order:0]",
  contentSection: `pf-contentSection px-[30px] border-[#e2e6ec] pt-7 pb-[30px] [border-bottom-width:1px] [border-bottom-style:solid] max-[1390.01px]:p-[25px]
    max-[980.01px]:p-[25px] @max-[700px]/profile:py-6 @max-[700px]/profile:px-5`,
  sectionEyebrow: `pf-sectionEyebrow mx-0 mt-0 mb-2 text-[#686868] text-[10px] font-semibold tracking-[1.2px]
    uppercase`,
  emptySection:
    "pf-emptySection mt-[18px] [&_p]:m-0 [&_p]:max-w-160 [&_p]:text-[#686868] [&_p]:text-[14px] [&_p]:leading-[1.9]",
  portfolioCard: `pf-portfolioCard rounded-[12px] border border-solid border-[#e2e6ec] block w-[min(100%,_355px)] mt-[22px]
    overflow-x-hidden overflow-y-hidden [background:#fff] text-inherit no-underline [transition:border-color_180ms,_box-shadow_180ms] hover:border-[#a1c6a1] hover:[box-shadow:0_5px_20px_#108a000b]
    @max-[700px]/profile:w-full @max-[700px]/profile:max-w-[355px]`,
  portfolioArt: `pf-portfolioArt relative grid h-39 overflow-x-hidden overflow-y-hidden items-center justify-items-center
    [background:linear-gradient(120deg,_#f0f3f7_0%,_#f9fafb_68%,_#eef1f5_100%)] after:rounded-[50%] after:border after:border-solid after:border-[#d9dfe7] after:absolute after:right-[-10px] after:bottom-[-42px]
    after:w-[125px] after:h-[125px] after:[box-shadow:0_0_0_16px_#f3f5f8,_0_0_0_17px_#e0e5ec] after:content-['']`,
  artCircle: `pf-artCircle rounded-[50%] border border-solid border-[#d9dfe7] absolute top-[-45px] left-[-35px]
    w-38 h-38 [background:#e7ebf0] opacity-[.65]`,
  artWindow: `pf-artWindow p-[9px] rounded-[9px] border border-solid border-[#d9dfe7] gap-1 relative
    z-[1] flex w-[142px] h-[95px] [background:#ffffffc9] [box-shadow:0_8px_22px_#53617013] [transform:rotate(-5deg)] [&_i]:rounded-[50%]
    [&_i]:w-1 [&_i]:h-1 [&_i]:[background:#d9dfe7] [&>svg]:absolute [&>svg]:top-[30px] [&>svg]:left-12 [&>svg]:text-[#8490a0]`,
  artArrow: "pf-artArrow absolute z-[2] top-[14px] right-[14px] text-[#686868]",
  portfolioCopy: `pf-portfolioCopy py-[17px] px-[18px] [&_h3]:m-0 [&_h3]:[overflow-wrap:anywhere] [&_h3]:text-[#181818] [&_h3]:text-[13px] [&_h3]:font-semibold
    [&_h3]:leading-[1.6] [&_p]:mx-0 [&_p]:gap-[6px] [&_p]:flex [&_p]:items-center [&_p]:mt-2 [&_p]:mb-0 [&_p]:[overflow-wrap:anywhere]
    [&_p]:text-[#686868] [&_p]:text-[11px]`,
  loadingState:
    "pf-loadingState py-12 px-8 gap-3 text-[#444444] text-[13px] flex items-center",
  loadError: `pf-loadError py-12 px-8 text-[#444444] text-[13px] [&_h2]:mx-0 [&_h2]:mt-0 [&_h2]:mb-[10px]
    [&_h2]:text-[#181818] [&_h2]:text-[19px] [&_p]:mx-0 [&_p]:mt-0 [&_p]:mb-5 [&_p]:leading-[1.8]`,
  workspaceGrid:
    "pf-workspaceGrid gap-6 grid grid-cols-[minmax(0,_1fr)_260px] [align-items:start] max-[1390.01px]:gap-[19px] max-[1390.01px]:grid-cols-[minmax(0,_1fr)_225px] max-[1150.01px]:grid-cols-[minmax(0,_1fr)]",
  profileSummary: `pf-profileSummary py-[15px] px-[30px] flex flex-wrap items-center gap-y-3 gap-x-6
    [border-bottom-width:1px] [border-bottom-style:solid] [border-bottom-color:#e2e6ec] [background:#fff] text-[#444444] text-[11px] [&>span]:gap-[7px] [&>span]:inline-flex
    [&>span]:items-center [&_svg]:text-[#6b7280] @max-[700px]/profile:py-[15px] @max-[700px]/profile:px-5 @max-[700px]/profile:gap-y-[11px] @max-[700px]/profile:gap-x-[17px]`,
  rightRail: `pf-rightRail gap-[19px] grid min-w-0 max-[1150.01px]:grid-cols-[1fr_1fr] max-[1150.01px]:[&>:first-child]:[grid-row:1_/_3] max-[1150.01px]:[&>:first-child]:max-w-full @max-[700px]/profile-page:grid-cols-[minmax(0,_1fr)]
    @max-[700px]/profile-page:[&>:first-child]:[grid-row:auto]`,
  tipCard: `pf-tipCard p-[23px] rounded-[15px] border border-solid border-[#e2e6ec] [background:#fff] [&_h2]:m-0
    [&_h2]:text-[#181818] [&_h2]:text-[17px] [&_h2]:font-[550] [&_h2]:leading-[1.5] [&>p:not(.pf-tipEyebrow)]:mx-0 [&>p:not(.pf-tipEyebrow)]:mt-3 [&>p:not(.pf-tipEyebrow)]:mb-[19px] [&>p:not(.pf-tipEyebrow)]:text-[#686868]
    [&>p:not(.pf-tipEyebrow)]:text-[13px] [&>p:not(.pf-tipEyebrow)]:leading-[1.85] [&>button]:p-0 [&>button]:border-0 [&>button]:border-none [&>button]:border-current [&>button]:gap-[10px] [&>button]:inline-flex
    [&>button]:items-center [&>button]:[background:transparent] [&>button]:text-[#108a00] [&>button]:[font-family:inherit] [&>button]:text-[12px] [&>button]:[font-style:inherit] [&>button]:font-[550] [&>button]:[font-stretch:inherit]
    [&>button]:[font-variant:inherit] [&>button]:leading-[inherit] [&>button]:cursor-pointer [&>button:disabled]:opacity-[.5] [&>button:disabled]:cursor-wait`,
  tipIcon: `pf-tipIcon rounded-[10px] grid w-9 h-9 items-center justify-items-center mb-[19px]
    [background:#eef0f4] text-[#444444]`,
  tipEyebrow:
    "pf-tipEyebrow mx-0 mt-0 mb-[10px] text-[#686868] text-[9px] font-semibold tracking-[.9px]",
  privacyNote: `pf-privacyNote py-0 px-[10px] gap-[9px] flex items-start text-[#686868] text-[11px]
    leading-[1.8] [&_svg]:shrink-0 [&_svg]:mt-[2px] [&_p]:m-0 max-[1150.01px]:self-start`,
  guideLabel:
    "pf-guideLabel mt-[6px] text-[#686868] text-[9px] font-semibold whitespace-nowrap tracking-[.7px] max-[1390.01px]:hidden",
  guideIntro:
    "pf-guideIntro mx-0 mt-[13px] mb-[19px] text-[#686868] text-[13px] leading-[1.8]",
  guideGrid: `pf-guideGrid gap-[11px] grid grid-cols-[repeat(3,_minmax(0,_1fr))] [&>:is(a,_button)]:p-4 [&>:is(a,_button)]:rounded-[11px] [&>:is(a,_button)]:border [&>:is(a,_button)]:border-solid
    [&>:is(a,_button)]:border-[#e2e6ec] [&>:is(a,_button)]:flex [&>:is(a,_button)]:min-w-0 [&>:is(a,_button)]:flex-col [&>:is(a,_button)]:items-start [&>:is(a,_button)]:[background:#f7f8fa] [&>:is(a,_button)]:text-[#181818] [&>:is(a,_button)]:[font-family:inherit]
    [&>:is(a,_button)]:[font-size:inherit] [&>:is(a,_button)]:[font-style:inherit] [&>:is(a,_button)]:font-[inherit] [&>:is(a,_button)]:[font-stretch:inherit] [&>:is(a,_button)]:[font-variant:inherit] [&>:is(a,_button)]:leading-[inherit] [&>:is(a,_button)]:text-left [&>:is(a,_button)]:no-underline
    [&>:is(a,_button)]:cursor-pointer [&>:is(a,_button):hover]:border-[#cbd2dc] [&>:is(a,_button):hover]:[background:#edf0f4] [&>:is(a,_button)>span]:rounded-[9px] [&>:is(a,_button)>span]:border [&>:is(a,_button)>span]:border-solid [&>:is(a,_button)>span]:border-[#e2e6ec] [&>:is(a,_button)>span]:grid
    [&>:is(a,_button)>span]:w-[34px] [&>:is(a,_button)>span]:h-[34px] [&>:is(a,_button)>span]:items-center [&>:is(a,_button)>span]:justify-items-center [&>:is(a,_button)>span]:mb-[14px] [&>:is(a,_button)>span]:[background:#eef0f4] [&>:is(a,_button)>span]:text-[#444444] [&_strong]:text-[12px]
    [&_strong]:font-semibold [&_strong]:leading-[1.65] [&_small]:mt-[6px] [&_small]:text-[#686868] [&_small]:text-[11px] [&_small]:leading-[1.8] max-[1390.01px]:grid-cols-[minmax(0,_1fr)] max-[1390.01px]:[&>:is(a,_button)]:p-[13px]
    max-[1390.01px]:[&>:is(a,_button)]:grid max-[1390.01px]:[&>:is(a,_button)]:grid-cols-[34px_minmax(0,_1fr)] max-[1390.01px]:[&>:is(a,_button)]:gap-x-[13px] max-[1390.01px]:[&>:is(a,_button)>span]:m-0 max-[1390.01px]:[&>:is(a,_button)>span]:[grid-row:1_/_3] max-[1390.01px]:[&_small]:mt-[3px]`,
};

export const preview = {
  previewIdentity: `pv-previewIdentity gap-5 flex items-center pb-[25px] mb-[25px] [border-bottom-width:1px] [border-bottom-style:solid]
    [border-bottom-color:#e2e6ec] [&_h3]:my-[6px] [&_h3]:mx-0 [&_h3]:text-[#181818] [&_h3]:text-[27px] [&_h3]:font-semibold [&_h3]:[overflow-wrap:anywhere] [&_p]:m-0
    [&_p]:gap-[6px] [&_p]:flex [&_p]:items-center [&_p]:text-[#686868] [&_p]:text-[13px] max-[760.01px]:gap-[13px] max-[760.01px]:[&_h3]:text-[22px]`,
  previewGrid: `pv-previewGrid gap-[26px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] [&>section]:min-w-0 [&_h3]:mx-0 [&_h3]:gap-2 [&_h3]:flex
    [&_h3]:items-center [&_h3]:mt-0 [&_h3]:mb-[15px] [&_h3]:text-[#181818] [&_h3]:text-[16px] [&_h3]:font-semibold [&_h3_svg]:text-[#6b7280] [&_h3_svg]:shrink-0
    [&_dl]:m-0 [&_dl>div+div]:mt-[13px] [&_dt]:text-[#686868] [&_dt]:text-[12px] [&_dd]:mx-0 [&_dd]:mt-1 [&_dd]:mb-0 [&_dd]:text-[#181818]
    [&_dd]:text-[14px] [&_dd]:leading-[1.7] [&_dd]:[overflow-wrap:anywhere] max-[760.01px]:grid-cols-[minmax(0,_1fr)]`,
  previewWide:
    "pv-previewWide col-span-full pt-6 [border-top-width:1px] [border-top-style:solid] [border-top-color:#e2e6ec] [&_.ui-biography]:mt-0",
  previewUrl:
    "pv-previewUrl gap-2 inline-flex items-center max-w-full text-[#108a00] text-[14px] [overflow-wrap:anywhere]",
};

const button =
  "py-[10px] px-5 rounded-[999px] border border-solid gap-2 inline-flex min-h-[43px] items-center justify-center text-[13px] font-semibold leading-[inherit] cursor-pointer [transition:background_150ms,_border-color_150ms] disabled:opacity-[.5] disabled:cursor-not-allowed";

export const ui = {
  dialogHeader: `ui-dialogHeader p-6 gap-4 flex items-start shrink-0 justify-between [border-bottom-width:1px]
    [border-bottom-style:solid] [border-bottom-color:#e2e6ec] [&_h2]:m-0 [&_h2]:text-[#181818] [&_h2]:text-[21px] [&_h2]:font-semibold [&_h2]:tracking-[-.5px] [&_p]:mx-0
    [&_p]:mt-2 [&_p]:mb-0 [&_p]:text-[#444444] [&_p]:text-[13px] [&_p]:leading-[1.8] max-[480.01px]:p-5 max-[480.01px]:[&_h2]:text-[19px]`,
  dialogFooter: `ui-dialogFooter py-[17px] px-6 gap-[11px] flex items-center shrink-0 justify-end
    [border-top-width:1px] [border-top-style:solid] [border-top-color:#e2e6ec] [background:#fff] max-[480.01px]:py-[15px] max-[480.01px]:px-[18px] max-[480.01px]:gap-2 max-[480.01px]:[&_.ui-primaryButton]:py-[10px]
    max-[480.01px]:[&_.ui-primaryButton]:px-[15px] max-[480.01px]:[&_.ui-primaryButton]:min-h-[41px] max-[480.01px]:[&_.ui-primaryButton]:text-[12px] max-[480.01px]:[&_.ui-secondaryButton]:py-[10px] max-[480.01px]:[&_.ui-secondaryButton]:px-[15px] max-[480.01px]:[&_.ui-secondaryButton]:min-h-[41px] max-[480.01px]:[&_.ui-secondaryButton]:text-[12px]`,
  avatar: `ui-avatar rounded-[50%] border border-solid border-[#d6e5cb] relative grid shrink-0
    w-22 h-22 items-center justify-items-center [background:#edf0f4] text-[#46515f] text-[29px] font-[650]
    tracking-[-1.4px] [&>span]:rounded-[50%] [&>span]:[border-width:3px] [&>span]:border-solid [&>span]:border-[#fff] [&>span]:absolute [&>span]:right-[-2px] [&>span]:bottom-[1px]
    [&>span]:grid [&>span]:w-[29px] [&>span]:h-[29px] [&>span]:items-center [&>span]:justify-items-center [&>span]:[background:#108a00] [&>span]:text-[#fff] max-[1390.01px]:w-[75px]
    max-[1390.01px]:h-[75px] max-[1390.01px]:text-[25px] max-[980.01px]:w-[74px] max-[980.01px]:h-[74px] max-[980.01px]:text-[25px] max-[760.01px]:w-[65px] max-[760.01px]:h-[65px] max-[760.01px]:text-[23px]
    max-[760.01px]:[&>span]:w-[25px] max-[760.01px]:[&>span]:h-[25px]`,
  roleLabel:
    "ui-roleLabel gap-[6px] inline-flex items-center text-[#444444] text-[12px] font-medium max-[760.01px]:text-[10px]",
  primaryButton: [
    font,
    button,
    "ui-primaryButton border-[transparent] [background:#108a00] text-[#fff] hover:[background:#087300] max-[1390.01px]:px-[17px] max-[1390.01px]:text-[12px]",
  ].join(" "),
  secondaryButton: [
    font,
    button,
    "ui-secondaryButton border-[#d7dfd7] [background:#fff] text-[#444444] hover:border-[#94b094] hover:[background:#f9fcf9]",
  ].join(" "),
  dangerButton: [
    font,
    button,
    "ui-dangerButton border-[transparent] [background:#b42337] text-[#fff] hover:[background:#931c2c]",
  ].join(" "),
  editButton: `ui-editButton p-0 rounded-[50%] border border-solid border-[#baceb1] inline-flex w-8
    h-8 shrink-0 items-center justify-center [background:#fff] text-[#108a00] cursor-pointer [transition:background_150ms,_border-color_150ms]
    hover:border-[#79a665] hover:[background:#f0f7eb] disabled:opacity-[.4] disabled:cursor-not-allowed`,
  muted: "ui-muted m-0 text-[#444444] text-[13px] leading-[1.85]",
  biography: `ui-biography mx-0 mt-[19px] mb-0 [overflow-wrap:anywhere] text-[#181818] text-[15px] leading-[1.95]
    whitespace-pre-wrap max-[760.01px]:text-[14px]`,
  skillList: `ui-skillList gap-[9px] flex flex-wrap mt-[21px] [&>span]:py-1 [&>span]:px-[10px] [&>span]:rounded-[4px]
    [&>span]:border-0 [&>span]:border-none [&>span]:border-current [&>span]:gap-[6px] [&>span]:inline-flex [&>span]:max-w-full [&>span]:items-center [&>span]:[background:#e2e7ee]
    [&>span]:text-[#181818] [&>span]:text-[13px] [&>span]:leading-[1.5] [&>span]:[overflow-wrap:anywhere]`,
  errorNotice: `ui-errorNotice py-3 px-[14px] rounded-[10px] border border-solid border-[#f0d6dc] mt-4
    [background:#fff5f6] text-[#a23a4d] text-[12px] leading-[1.8]`,
  dialog: `ui-dialog p-0 m-auto rounded-[18px] border-0 border-none border-current w-[min(680px,_calc(100vw_-_32px))]
    max-w-none max-h-[calc(100svh_-_40px)] overflow-x-hidden overflow-y-hidden [background:#fff] text-[#181818] [box-shadow:0_20px_65px_#00000029] backdrop:[background:transparent]
    backdrop:[backdrop-filter:none] motion-reduce:[&_*]:[transition:none]`,
  dialogSurface: `ui-dialogSurface flex max-h-[calc(100svh_-_40px)] flex-col [&>form]:flex [&>form]:min-h-0 [&>form]:flex-col [&>form]:overflow-x-hidden
    [&>form]:overflow-y-hidden`,
  closeButton: `ui-closeButton p-0 rounded-[50%] border border-solid border-[#e2e6ec] grid w-8
    h-8 shrink-0 items-center justify-items-center [background:#fff] text-[#686868] cursor-pointer disabled:opacity-[.4]
    disabled:cursor-wait`,
  dialogBody:
    "ui-dialogBody p-6 min-h-0 overflow-y-auto overscroll-contain max-[480.01px]:p-5",
  formGrid: `ui-formGrid p-0 m-0 border-0 border-none border-current grid grid-cols-[repeat(2,_minmax(0,_1fr))]
    gap-y-[19px] gap-x-[17px] max-[480.01px]:gap-[18px] max-[480.01px]:grid-cols-[minmax(0,_1fr)]`,
  field: `ui-field gap-2 flex min-w-0 flex-col text-[#181818] text-[14px] font-medium
    [&+.ui-field:not(.ui-formGrid_.ui-field)]:mt-5 [&_b]:text-[#dc2626] [&_b]:font-medium [&_input]:leading-[inherit] [&_select]:leading-[inherit] [&_textarea]:leading-[1.8] [&_textarea]:resize-y [&_:is(input,select,textarea)]:py-[11px]
    [&_:is(input,select,textarea)]:px-[13px] [&_:is(input,select,textarea)]:rounded-[9px] [&_:is(input,select,textarea)]:border [&_:is(input,select,textarea)]:border-solid [&_:is(input,select,textarea)]:border-[#cbd2dc] [&_:is(input,select,textarea)]:w-full [&_:is(input,select,textarea)]:min-w-0 [&_:is(input,select,textarea)]:[background:#fff]
    [&_:is(input,select,textarea)]:text-[#181818] [&_:is(input,select,textarea)]:[font-family:inherit] [&_:is(input,select,textarea)]:text-[14px] [&_:is(input,select,textarea)]:[font-style:inherit] [&_:is(input,select,textarea)]:font-normal [&_:is(input,select,textarea)]:[font-stretch:inherit] [&_:is(input,select,textarea)]:[font-variant:inherit] [&_:is(input,select,textarea)]:[outline-style:none]
    [&_:is(input,select,textarea)]:[outline-width:medium] [&_:is(input,select,textarea)]:[outline-color:currentColor] [&_:is(input,select,textarea)]:[transition:border-color_150ms,_box-shadow_150ms] [&_:is(input,select,textarea):focus]:border-[#98c398] [&_:is(input,select,textarea):focus]:[box-shadow:0_0_0_3px_#edf7ed] [&_:is(input,select,textarea):disabled]:[background:#f7f8fa] [&_:is(input,select,textarea)[aria-invalid=true]]:border-[#cd7d8e] [&_:is(input,textarea)::placeholder]:text-[#686868]`,
  requiredNote:
    "ui-requiredNote [&_span]:text-[#dc2626] [&_span]:font-medium mx-0 mt-0 mb-[18px] text-[#686868] text-[11px]",
  wideField: "ui-wideField [&.ui-wideField]:col-span-full",
  fieldError:
    "ui-fieldError block text-[11px] font-normal leading-[1.8] text-[#b43d58]",
  readOnlyField: `ui-readOnlyField p-4 rounded-[9px] border border-solid border-[#e2e6ec] mt-5 [background:#f7f8fa]
    [&>span]:text-[#686868] [&>span]:text-[12px] [&_p]:my-[7px] [&_p]:mx-0 [&_p]:[overflow-wrap:anywhere] [&_p]:text-[#444444] [&_p]:text-[13px] [&_small]:text-[#686868]
    [&_small]:text-[11px]`,
  deleteDescription:
    "ui-deleteDescription m-0 text-[#444444] text-[13px] leading-[1.9]",
  spin: "ui-spin animate-[uj-profile-spin_900ms_linear_infinite] motion-reduce:animate-none",
  skillsDialogBody: "ui-skillsDialogBody [&.ui-skillsDialogBody]:min-h-60",
  suggestionPicker: "ui-suggestionPicker min-w-0",
  suggestionInputWrap: "ui-suggestionInputWrap relative [&>input]:pr-10",
  suggestionClear: `ui-suggestionClear p-0 rounded-[50%] border-0 border-none border-current absolute top-[50%]
    right-[10px] grid w-[25px] h-[25px] items-center justify-items-center [transform:translateY(-50%)] [background:transparent]
    text-[#555] cursor-pointer hover:[background:#f1f1f1] hover:text-[#111] disabled:opacity-[.4] disabled:cursor-wait`,
  suggestionChevron:
    "ui-suggestionChevron absolute top-[50%] right-[14px] [transform:translateY(-50%)] text-[#757575] pointer-events-none",
  suggestionHint:
    "ui-suggestionHint block mt-2 text-[#686868] text-[12px] font-normal leading-[1.75]",
  fieldSuggestions: "ui-fieldSuggestions max-h-[210px] mt-[7px]",
  skillsPicker: "ui-skillsPicker min-w-0",
  skillsBox: `ui-skillsBox py-2 rounded-[11px] border border-solid border-[#cbd2dc] gap-[6px] relative
    flex min-h-13 flex-wrap items-center pr-[38px] pl-[9px] [background:#fff] cursor-text
    focus-within:border-[#7fac7f] focus-within:[box-shadow:0_0_0_3px_#edf7ed] [&_.ui-skillsSearch]:py-[3px] [&_.ui-skillsSearch]:px-[2px] [&_.ui-skillsSearch]:rounded-[0] [&_.ui-skillsSearch]:border-0 [&_.ui-skillsSearch]:border-none [&_.ui-skillsSearch]:border-current
    [&_.ui-skillsSearch]:w-[130px] [&_.ui-skillsSearch]:min-w-[90px] [&_.ui-skillsSearch]:min-h-7 [&_.ui-skillsSearch]:grow [&_.ui-skillsSearch]:shrink-0 [&_.ui-skillsSearch]:basis-[110px] [&_.ui-skillsSearch]:[background:transparent] [&_.ui-skillsSearch]:text-[13px]
    [&_.ui-skillsSearch]:[box-shadow:none] [&_.ui-skillsSearch:focus]:border-0 [&_.ui-skillsSearch:focus]:border-none [&_.ui-skillsSearch:focus]:border-current [&_.ui-skillsSearch:focus]:[box-shadow:none] [&_.ui-skillsSearch::placeholder]:text-[#686868]`,
  skillsBoxInvalid:
    "ui-skillsBoxInvalid [&.ui-skillsBoxInvalid]:border-[#cb6f86]",
  skillsBoxDisabled:
    "ui-skillsBoxDisabled [&.ui-skillsBoxDisabled]:[background:#f7f8fa]",
  skillChips: "ui-skillChips contents",
  skillChip: `ui-skillChip py-1 rounded-[4px] gap-[5px] inline-flex max-w-full items-center pr-2
    pl-[10px] [background:#e7ebf0] text-[#181818] text-[13px] leading-[1.4] [&>span]:[overflow-wrap:anywhere] [&>button]:p-0 [&>button]:rounded-[50%]
    [&>button]:border-0 [&>button]:border-none [&>button]:border-current [&>button]:grid [&>button]:w-4 [&>button]:h-4 [&>button]:shrink-0 [&>button]:items-center
    [&>button]:justify-items-center [&>button]:[background:transparent] [&>button]:text-[#444444] [&>button]:cursor-pointer [&>button:hover]:[background:#e2e6ec] [&>button:hover]:text-[#181818] [&>button:disabled]:opacity-[.4] [&>button:disabled]:cursor-wait`,
  skillsSearch: "ui-skillsSearch",
  clearSkills: `ui-clearSkills p-0 rounded-[50%] border border-solid border-[#cbd2dc] absolute top-3
    right-[10px] grid w-[21px] h-[21px] items-center justify-items-center [background:#fff] text-[#444444]
    cursor-pointer disabled:opacity-[.4] disabled:cursor-wait`,
  skillsHelper: `ui-skillsHelper mx-0 gap-3 flex items-baseline justify-between mt-[9px] mb-0
    text-[#686868] text-[12px] leading-[1.8] [&_small]:[font-family:inherit] [&_small]:[font-size:inherit] [&_small]:[font-style:inherit] [&_small]:font-[inherit] [&_small]:[font-stretch:inherit]
    [&_small]:[font-variant:inherit] [&_small]:leading-[inherit] [&>span]:shrink-0 [&>span]:text-[#686868]`,
  skillsSuggestions: `ui-skillsSuggestions p-[5px] mx-0 rounded-[10px] border border-solid border-[#e2e6ec] max-h-[225px]
    mt-2 mb-0 overflow-y-auto [background:#fff] [box-shadow:0_8px_24px_#37483712] list-none overscroll-contain [&>li]:py-[10px]
    [&>li]:px-3 [&>li]:rounded-[6px] [&>li]:gap-3 [&>li]:flex [&>li]:items-center [&>li]:justify-between [&>li]:text-[#444444] [&>li]:text-[13px]
    [&>li]:font-normal [&>li]:leading-[1.6] [&>li]:cursor-pointer [&>li>span]:[overflow-wrap:anywhere] [&>li>svg]:shrink-0 [&>li>svg]:text-[#76a476] [&>li:hover]:[background:#edf0f4] [&>li:hover]:text-[#181818]
    [&_.ui-activeSkillOption]:[background:#edf0f4] [&_.ui-activeSkillOption]:text-[#181818]`,
  activeSkillOption: "ui-activeSkillOption",
  skillsDuplicate:
    "ui-skillsDuplicate mx-0 mt-[9px] mb-0 text-[#686868] text-[11px] leading-[1.8]",
  previewDialog:
    "ui-previewDialog [&.ui-previewDialog]:w-[min(920px,_calc(100vw_-_32px))]",
};
