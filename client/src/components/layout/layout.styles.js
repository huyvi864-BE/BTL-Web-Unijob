// Static Tailwind utilities; short markers scope descendant/state selectors.
const font =
  "[font-family:inherit] [font-style:inherit] [font-stretch:inherit] [font-variant:inherit]";

export const shell = {
  workspace: `ws-workspace [--rail-width:68px] [--rail-inner-width:236px] [--rail-duration:560ms] [--rail-ease:cubic-bezier(.25,_.8,_.25,_1)] [--rail-text-duration:140ms] [--rail-text-delay:0ms]
    min-h-[100svh] [background:#f3f4f6] text-[#181818] [font-family:Inter,_ui-sans-serif,_system-ui,_-apple-system,_'Segoe_UI',_sans-serif] [&_:is(a,_button,_summary):focus-visible]:[outline-width:2px] [&_:is(a,_button,_summary):focus-visible]:[outline-style:solid] [&_:is(a,_button,_summary):focus-visible]:[outline-color:#108a00]
    [&_:is(a,_button,_summary):focus-visible]:[outline-offset:-2px] max-[760.01px]:[--rail-width:0px] motion-reduce:[--rail-duration:0s] motion-reduce:[--rail-text-duration:0s] motion-reduce:[--rail-text-delay:0s] motion-reduce:[&_*]:[transition:none]! motion-reduce:[&_*::after]:[transition:none]!
    max-[760.01px]:[&.ws-workspace]:[--rail-width:0px]`,
  expanded: `ws-expanded [&.ws-expanded]:[--rail-width:260px] [&.ws-expanded]:[--rail-text-duration:240ms] [&.ws-expanded]:[--rail-text-delay:160ms] [&_.ws-expandButton]:invisible [&_.ws-expandButton]:pointer-events-none [&_.ws-collapseButton]:opacity-[1]
    [&_.ws-collapseButton]:visible [&_.ws-collapseButton]:[transition:opacity_var(--rail-text-duration)_ease-out_var(--rail-text-delay),_visibility_0s] [&_.ws-railText]:opacity-[1] [&_.ws-railText]:visible [&_.ws-railText]:transform-none [&_.ws-railText]:[transition:opacity_var(--rail-text-duration)_ease-out_var(--rail-text-delay),_transform_var(--rail-text-duration)_ease-out_var(--rail-text-delay),_visibility_0s] [&_.ws-brandMark]:opacity-[0]
    [&_.ws-brandMark]:invisible [&_.ws-brandMark]:[transition:opacity_130ms_ease,_visibility_0s_130ms] [&_.ws-brandWord]:opacity-[1] [&_.ws-brandWord]:visible [&_.ws-brandWord]:[clip-path:inset(0_0_0_0)] [&_.ws-brandWord]:[transition:opacity_280ms_ease_100ms,_clip-path_440ms_var(--rail-ease)_70ms,_visibility_0s]`,
  mobileOpen: `ws-mobileOpen [&.ws-mobileOpen]:[--rail-text-duration:240ms] [&.ws-mobileOpen]:[--rail-text-delay:160ms] [&_.ws-railText]:opacity-[1] [&_.ws-railText]:visible [&_.ws-railText]:transform-none [&_.ws-railText]:[transition:opacity_var(--rail-text-duration)_ease-out_var(--rail-text-delay),_transform_var(--rail-text-duration)_ease-out_var(--rail-text-delay),_visibility_0s]
    max-[760.01px]:[&_.ws-rail]:visible max-[760.01px]:[&_.ws-rail]:transform-none max-[760.01px]:[&_.ws-scrim]:border-0 max-[760.01px]:[&_.ws-scrim]:border-none max-[760.01px]:[&_.ws-scrim]:border-current max-[760.01px]:[&_.ws-scrim]:block max-[760.01px]:[&_.ws-scrim]:fixed
    max-[760.01px]:[&_.ws-scrim]:top-0 max-[760.01px]:[&_.ws-scrim]:right-0 max-[760.01px]:[&_.ws-scrim]:bottom-0 max-[760.01px]:[&_.ws-scrim]:left-0 max-[760.01px]:[&_.ws-scrim]:z-[29] max-[760.01px]:[&_.ws-scrim]:[background:#142c255c] [&_.ws-brandMark]:opacity-[0]
    [&_.ws-brandMark]:invisible [&_.ws-brandMark]:[transition:opacity_130ms_ease,_visibility_0s_130ms] [&_.ws-brandWord]:opacity-[1] [&_.ws-brandWord]:visible [&_.ws-brandWord]:[clip-path:inset(0_0_0_0)] [&_.ws-brandWord]:[transition:opacity_280ms_ease_100ms,_clip-path_440ms_var(--rail-ease)_70ms,_visibility_0s]`,
  rail: `ws-rail p-3 fixed top-0 right-auto bottom-0 left-0 z-[30]
    flex w-[var(--rail-width)] h-[100svh] flex-col box-border [background:#f3f4f6] [box-shadow:inset_-1px_0_0_#e1e6e2] [transition:width_var(--rail-duration)_var(--rail-ease)]
    max-[760.01px]:w-65 max-[760.01px]:invisible max-[760.01px]:[transform:translateX(-100%)] max-[760.01px]:[transition:transform_var(--rail-duration)_var(--rail-ease),_visibility_var(--rail-duration)]`,
  brandRow: "ws-brandRow relative h-16 shrink-0",
  brandClip: "ws-brandClip w-full h-full overflow-x-hidden overflow-y-hidden",
  brand: "ws-brand relative flex w-[var(--rail-inner-width)] h-16 items-center",
  brandHome: `ws-brandHome relative block w-44 h-11 shrink-0 text-[#181818]
    no-underline`,
  iconSlot: `ws-iconSlot flex w-11 h-11 grow-0 shrink-0 basis-11 items-center
    justify-center [&>svg]:shrink-0`,
  brandMark: `ws-brandMark pointer-events-none absolute left-1 top-1 grid w-9
    h-9 place-items-center rounded-full bg-[#181818] text-white text-[17px] font-[780]
    tracking-[-1px] leading-none opacity-[1] visible [transition:opacity_200ms_ease_120ms,_visibility_0s_120ms]`,
  brandWord: `ws-brandWord pointer-events-none absolute left-1 top-0 flex h-11
    items-center text-[#181818] text-[26px] font-[750] tracking-[-1.1px] leading-none whitespace-nowrap
    opacity-[0] invisible [clip-path:inset(0_100%_0_0)] [transition:opacity_130ms_ease,_clip-path_200ms_ease,_visibility_0s_130ms]`,
  expandButton: `ws-expandButton absolute top-[10px] left-0 grid w-11 h-11
    place-items-center p-0 border-0 rounded-full bg-transparent text-white cursor-pointer
    [&>span]:grid [&>span]:w-9 [&>span]:h-9 [&>span]:place-items-center [&>span]:rounded-full [&>span]:bg-[#181818] [&>span]:opacity-[0]
    [&>span]:[transition:opacity_140ms_ease] [&:is(:hover,_:focus-visible)>span]:opacity-[1] max-[760.01px]:hidden`,
  collapseButton: `ws-collapseButton p-0 rounded-[7px] border-0 border-none border-current absolute top-4
    right-0 grid w-8 h-8 items-center justify-items-center [background:transparent] text-[#686868]
    cursor-pointer opacity-[0] invisible [transition:opacity_var(--rail-text-duration)_ease-out,_visibility_0s_var(--rail-text-duration)] hover:[background:#e4e8ee] hover:text-[#181818] max-[760.01px]:hidden`,
  railText: "ws-railText opacity-[0] invisible [transform:translateX(-4px)] whitespace-nowrap [transition:opacity_var(--rail-text-duration)_ease-out,_transform_var(--rail-text-duration)_ease-out,_visibility_0s_var(--rail-text-duration)]",
  nav: `ws-nav gap-1 flex min-h-0 grow shrink basis-[0%] flex-col
    overflow-x-hidden overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`,
  navItem: [
    font,
    `ws-navItem p-0 rounded-[9px] border-0 border-none border-current gap-3 relative
    flex w-full h-11 min-h-11 shrink-0 items-center justify-start box-border
    overflow-x-hidden overflow-y-hidden [background:transparent] text-[#181818] text-[14px] font-medium leading-[inherit] no-underline
    text-left cursor-pointer whitespace-nowrap [transition:background-color_140ms,_color_140ms] hover:[background:#e4e8ee] [&.ws-active]:[background:#d5dae4] [&.ws-active]:text-[#181818] [&.ws-active]:font-semibold`,
  ].join(" "),
  help: `ws-help [&_summary]:p-0 [&_summary]:rounded-[9px] [&_summary]:border-0 [&_summary]:border-none [&_summary]:border-current [&_summary]:gap-3 [&_summary]:relative
    [&_summary]:flex [&_summary]:w-full [&_summary]:h-11 [&_summary]:min-h-11 [&_summary]:shrink-0 [&_summary]:items-center [&_summary]:justify-start [&_summary]:box-border
    [&_summary]:overflow-x-hidden [&_summary]:overflow-y-hidden [&_summary]:[background:transparent] [&_summary]:text-[#181818] [&_summary]:[font-family:inherit] [&_summary]:text-[14px] [&_summary]:[font-style:inherit] [&_summary]:font-medium
    [&_summary]:[font-stretch:inherit] [&_summary]:[font-variant:inherit] [&_summary]:leading-[inherit] [&_summary]:no-underline [&_summary]:text-left [&_summary]:cursor-pointer [&_summary]:whitespace-nowrap [&_summary]:[transition:background-color_140ms,_color_140ms]
    [&_summary]:list-none [&_summary:hover]:[background:#e4e8ee] relative [&_summary::-webkit-details-marker]:hidden`,
  navLabel: "ws-navLabel grow-0 shrink-0 basis-40 min-w-0",
  active: "ws-active",
  secondaryStart: "ws-secondaryStart mt-5",
  railBottom: "ws-railBottom gap-1 shrink-0 grid pt-4 mt-auto",
  helpContent: `ws-helpContent p-5 rounded-[12px] border border-solid border-[#d8e2da] absolute z-[35]
    left-[calc(100%_+_15px)] bottom-0 w-[290px] [background:#fff] [box-shadow:0_12px_36px_#18372518] [&_strong]:block [&_strong]:text-[15px] [&_p]:mt-[9px]
    [&_p]:text-[#444] [&_p]:text-[13px] [&_p]:leading-[1.7] max-[760.01px]:left-0 max-[760.01px]:bottom-[50px] max-[760.01px]:w-57`,
  canvas:
    "ws-canvas flex min-h-[100svh] flex-col ml-[var(--rail-width)] [background:#fff] [transition:margin-left_var(--rail-duration)_var(--rail-ease)]",
  content: `ws-content px-[30px] w-full grow shrink basis-[0%] pt-[25px] pb-9
    min-[1700px]:px-9 max-[760.01px]:px-[14px] max-[760.01px]:pt-[18px] max-[760.01px]:pb-7`,
  pageNavigation: `ws-pageNavigation gap-3 flex min-h-[43px] flex-wrap items-center mb-[23px] max-[760.01px]:gap-[10px]
    max-[760.01px]:flex-nowrap max-[760.01px]:mb-[18px]`,
  footer: `ws-footer py-[18px] px-[30px] gap-3 flex items-center [border-top-width:1px] [border-top-style:solid]
    [border-top-color:#e2e8e3] text-[#444] text-[11px] [&>span:first-child]:text-[#181818] [&>span:first-child]:text-[15px] [&>span:first-child]:font-bold [&>svg]:ml-auto max-[760.01px]:p-4
    max-[760.01px]:text-[10px]`,
  mobileClose: `ws-mobileClose hidden max-[760.01px]:p-0 max-[760.01px]:rounded-[8px] max-[760.01px]:border-0 max-[760.01px]:border-none max-[760.01px]:border-current max-[760.01px]:grid
    max-[760.01px]:absolute max-[760.01px]:top-4 max-[760.01px]:right-0 max-[760.01px]:w-8 max-[760.01px]:h-8 max-[760.01px]:items-center max-[760.01px]:justify-items-center max-[760.01px]:[background:#e2e6ec]
    max-[760.01px]:text-[#181818]`,
  mobileMenu: `ws-mobileMenu hidden max-[760.01px]:rounded-[8px] max-[760.01px]:border-0 max-[760.01px]:border-none max-[760.01px]:border-current max-[760.01px]:grid max-[760.01px]:w-[35px]
    max-[760.01px]:h-[35px] max-[760.01px]:shrink-0 max-[760.01px]:items-center max-[760.01px]:justify-items-center max-[760.01px]:[background:#edf3ed] max-[760.01px]:text-[#181818]`,
  scrim: "ws-scrim hidden",
};

export const account = {
  root: `am-root px-0 mx-0 [--menu-surface:#fff] [--menu-ink:#181818] [--menu-muted:#707070] [--menu-line:#e2e6ec] [--menu-hover:#eef0f4]
    [--menu-accent:#108a00] [--menu-danger:#b32626] relative min-w-0 pt-[13px] pb-5 mt-[10px] mb-[19px]
    [border-bottom-width:1px] [border-bottom-style:solid] [border-bottom-color:#dde3dc] motion-reduce:[&_*]:[transition:none]! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*::before]:[transition:none]! motion-reduce:[&_*::before]:animate-none! motion-reduce:[&_*::after]:[transition:none]!
    motion-reduce:[&_*::after]:animate-none!`,
  trigger: [
    font,
    `am-trigger p-0 rounded-[11px] border-0 border-none border-current flex w-full
    h-15 items-center justify-start overflow-x-hidden overflow-y-hidden [background:transparent] text-[color:var(--menu-ink)] [font-size:inherit]
    font-[inherit] leading-[inherit] text-left cursor-pointer [transition:background_.2s] hover:[background:#e4e8ee] [&[aria-expanded=true]_.am-avatar]:[box-shadow:0_0_0_3px_#f3f4f6,_0_0_0_5px_#6b9f56] focus-visible:[outline-width:2px]
    focus-visible:[outline-style:solid] focus-visible:[outline-color:var(--menu-accent)] focus-visible:[outline-offset:3px]`,
  ].join(" "),
  triggerInner: `am-triggerInner gap-3 flex w-[var(--rail-inner-width,_236px)] grow-0 shrink-0 basis-[var(--rail-inner-width,_236px)] items-center
    justify-start`,
  avatarSlot: `am-avatarSlot grid w-11 h-11 grow-0 shrink-0 basis-11 items-center
    justify-items-center`,
  avatar: `am-avatar rounded-[50%] border border-solid border-[#d9dfe7] grid w-[38px] h-[38px]
    shrink-0 items-center justify-items-center overflow-x-hidden overflow-y-hidden [background:#edf0f4] text-[#46515f] text-[12px]
    font-[650] [transition:box-shadow_.2s]`,
  triggerCopy: `am-triggerCopy block min-w-0 grow shrink basis-[0%] opacity-[0] invisible
    [transform:translateX(-6px)] whitespace-nowrap [transition:opacity_var(--rail-text-duration,_120ms)_ease-out,_transform_var(--rail-text-duration,_120ms)_ease-out,_visibility_0s_var(--rail-text-duration,_120ms)] [&>strong]:block [&>strong]:overflow-x-hidden [&>strong]:overflow-y-hidden [&>strong]:text-[14px] [&>strong]:font-semibold
    [&>strong]:text-ellipsis [&>strong]:whitespace-nowrap [&>span]:block [&>span]:mt-1 [&>span]:text-[#686868] [&>span]:text-[12px] [&>span]:whitespace-nowrap`,
  chevron:
    "am-chevron block shrink-0 mr-[6px] text-[#70766c] opacity-[0] invisible [transition:opacity_var(--rail-text-duration,_120ms)_ease-out,_visibility_0s_var(--rail-text-duration,_120ms)]",
  open: `am-open [&_.am-chevron]:[transform:rotate(180deg)] [&_.am-menu]:transform-none [&_.am-menu]:opacity-[1] [&_.am-menu]:visible [&_.am-menu]:[transition:transform_.55s_cubic-bezier(.34,1.45,.64,1),_opacity_.15s,_visibility_0s] [&_.am-menu>*]:opacity-[1] [&_.am-menu>*]:transform-none
    [&_.am-menu>*]:[transition-delay:calc(70ms_+_var(--item)_*_35ms)]`,
  expanded:
    "am-expanded [&_.am-triggerCopy]:opacity-[1] [&_.am-triggerCopy]:visible [&_.am-triggerCopy]:transform-none [&_.am-triggerCopy]:[transition:opacity_var(--rail-text-duration,_260ms)_ease-out_var(--rail-text-delay,_180ms),_transform_var(--rail-text-duration,_260ms)_ease-out_var(--rail-text-delay,_180ms),_visibility_0s] [&_.am-chevron]:opacity-[1] [&_.am-chevron]:visible [&_.am-chevron]:[transition:opacity_var(--rail-text-duration,_260ms)_ease-out_var(--rail-text-delay,_180ms),_visibility_0s]",
  menu: `am-menu p-2 rounded-[16px] border border-solid border-[var(--menu-line)] absolute z-[60]
    top-[6px] left-[calc(100%_+_20px)] w-[min(292px,_calc(100vw_-_32px))] max-h-[calc(100svh_-_130px)] overflow-y-auto [background:var(--menu-surface)] text-[color:var(--menu-ink)] [box-shadow:0_22px_44px_-18px_#00000042,_0_4px_12px_-6px_#00000024]
    [transform-origin:-22px_36px] [transform:scale(.16)] opacity-[0] invisible [transition:transform_.28s_cubic-bezier(.2,.8,.2,1),_opacity_.2s,_visibility_0s_.28s] overscroll-contain [&>*]:relative [&>*]:opacity-[0]
    [&>*]:[transform:translateY(-6px)] [&>*]:[transition:opacity_.15s,_transform_.35s_cubic-bezier(.34,1.45,.64,1)] max-[760.01px]:top-[calc(100%_-_13px)] max-[760.01px]:left-0 max-[760.01px]:w-57 max-[760.01px]:max-h-[calc(100svh_-_218px)] max-[760.01px]:[transform-origin:27px_-25px]`,
  menuIdentity: `am-menuIdentity px-[11px] gap-[11px] flex items-center pt-[13px] pb-[10px] [&_.am-avatar]:w-[42px]
    [&_.am-avatar]:h-[42px] [&>div]:min-w-0 [&_strong]:block [&_strong]:[overflow-wrap:anywhere] [&_strong]:text-[14px] [&_strong]:font-semibold [&_strong]:leading-[1.5] [&_div>span]:block
    [&_div>span]:mt-[3px] [&_div>span]:text-[color:var(--menu-muted)] [&_div>span]:text-[12px] [&_div>span]:[overflow-wrap:anywhere] [&_div>span]:leading-[1.5] max-[760.01px]:px-[7px] max-[760.01px]:gap-2 max-[760.01px]:[&_.am-avatar]:w-[35px]
    max-[760.01px]:[&_.am-avatar]:h-[35px] max-[760.01px]:[&_strong]:text-[13px] max-[760.01px]:[&_div>span]:text-[11px]`,
  role: `am-role px-[11px] gap-[7px] flex items-center justify-between pt-[3px] pb-[11px]
    [&>span]:py-1 [&>span]:px-2 [&>span]:rounded-[5px] [&>span]:[background:#eef0f4] [&>span]:text-[#5e6775] [&>span]:text-[10px] [&>span]:font-[550] [&_small]:text-[#888]
    [&_small]:text-[10px] max-[760.01px]:px-[7px]`,
  separator:
    "am-separator my-[6px] mx-[5px] h-[1px] [background:var(--menu-line)]",
  item: [
    font,
    `am-item py-[9px] px-[11px] rounded-[9px] border-0 border-none border-current gap-[11px]
    flex w-full min-h-[41px] items-center [background:transparent] text-[color:var(--menu-ink)] text-[13px] font-[450]
    leading-[1.5] text-left no-underline cursor-pointer [&_svg]:shrink-0 [&_svg]:text-[#71766d] [&_svg]:[stroke-width:1.5] hover:[outline-style:none]
    hover:[outline-width:medium] hover:[outline-color:currentColor] hover:[background:var(--menu-hover)] focus-visible:[outline-style:none] focus-visible:[outline-width:medium] focus-visible:[outline-color:currentColor] focus-visible:[background:var(--menu-hover)] focus-visible:[box-shadow:inset_0_0_0_1px_#c6d7bb]
    [&.am-signOut]:text-[color:var(--menu-danger)] [&.am-signOut_svg]:text-[color:var(--menu-danger)] [&.am-signOut:hover]:[background:#fcf1f0] [&.am-signOut:hover]:[box-shadow:none] [&.am-signOut:focus-visible]:[background:#fcf1f0] [&.am-signOut:focus-visible]:[box-shadow:none] max-[760.01px]:px-2 max-[760.01px]:min-h-[42px]
    max-[760.01px]:text-[12px]`,
  ].join(" "),
  signOut: "am-signOut",
};

export const breadcrumb = {
  breadcrumb: `bc-breadcrumb py-[5px] rounded-[12px] border border-solid border-[#e2e6ec] inline-flex max-w-full
    min-h-[43px] items-center pr-[9px] pl-[6px] [background:#ffffffd9] [box-shadow:0_1px_2px_#00000003,_0_14px_30px_-20px_#00000018] text-[#181818] [&_ol]:p-0
    [&_ol]:m-0 [&_ol]:flex [&_ol]:min-w-0 [&_ol]:flex-wrap [&_ol]:items-center [&_ol]:list-none [&_:is(a,_button):focus-visible]:[outline-width:2px] [&_:is(a,_button):focus-visible]:[outline-style:solid]
    [&_:is(a,_button):focus-visible]:[outline-color:#6b9f56] [&_:is(a,_button):focus-visible]:[outline-offset:-2px] max-[480.01px]:p-[3px] max-[480.01px]:rounded-[10px] max-[480.01px]:min-h-[39px] motion-reduce:[&_*]:[transition:none]!`,
  stepGroup: "bc-stepGroup flex min-w-0 items-center",
  step: `bc-step grid grid-cols-[1fr] min-w-0 opacity-[1] [transition:grid-template-columns_.55s_cubic-bezier(.25,1,.35,1),_opacity_.3s_cubic-bezier(.2,.8,.2,1)] [&>span]:flex [&>span]:min-w-0
    [&>span]:items-center [&>span]:overflow-x-hidden [&>span]:overflow-y-hidden [&.bc-folded]:grid-cols-[0fr] [&.bc-folded]:opacity-[0] [&.bc-folded]:[transition:grid-template-columns_.45s_cubic-bezier(.5,0,.2,1),_opacity_.2s]`,
  folded: "bc-folded [&_.bc-inner]:[transform:translateX(-10px)_scale(.9)]",
  inner:
    "bc-inner flex min-w-0 items-center [transition:transform_.6s_cubic-bezier(.3,1.6,.5,1)]",
  separator: "bc-separator w-[14px] shrink-0 text-[#b0b7ab] max-[480.01px]:w-3",
  link: [
    font,
    `bc-link py-0 px-[9px] rounded-[8px] border-0 border-none border-current gap-[7px]
    inline-flex min-h-[30px] items-center justify-center [background:transparent] text-[#5e6775] text-[12px] font-[450]
    leading-[inherit] no-underline whitespace-nowrap [transition:color_.2s,_background-color_.2s] hover:[background:#edf0f4] hover:text-[#181818] max-[480.01px]:px-[7px] max-[480.01px]:text-[11px]
    max-[480.01px]:min-w-[31px] max-[480.01px]:[&>span]:hidden`,
  ].join(" "),
  more: [
    font,
    `bc-more py-0 px-[9px] rounded-[8px] border-0 border-none border-current gap-[7px]
    inline-flex min-h-[30px] items-center justify-center [background:transparent] text-[#5e6775] text-[12px] font-[450]
    leading-[inherit] no-underline whitespace-nowrap [transition:color_.2s,_background-color_.2s] cursor-pointer hover:[background:#edf0f4] hover:text-[#181818]`,
  ].join(" "),
  current: `bc-current py-0 px-[9px] flex min-h-[30px] items-center text-[#181818] text-[12px]
    font-semibold whitespace-nowrap max-[480.01px]:px-[7px] max-[480.01px]:text-[11px]`,
};
