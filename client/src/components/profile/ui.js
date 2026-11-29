// Static Tailwind utilities; short markers scope descendant/state selectors.
const font =
  "[font-family:inherit] [font-style:inherit] [font-stretch:inherit] [font-variant:inherit]";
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
    [&+.ui-field:not(.ui-formGrid_.ui-field)]:mt-5 [&_b]:text-[#686868] [&_b]:font-medium [&_input]:leading-[inherit] [&_select]:leading-[inherit] [&_textarea]:leading-[1.8] [&_textarea]:resize-y [&_:is(input,select,textarea)]:py-[11px]
    [&_:is(input,select,textarea)]:px-[13px] [&_:is(input,select,textarea)]:rounded-[9px] [&_:is(input,select,textarea)]:border [&_:is(input,select,textarea)]:border-solid [&_:is(input,select,textarea)]:border-[#cbd2dc] [&_:is(input,select,textarea)]:w-full [&_:is(input,select,textarea)]:min-w-0 [&_:is(input,select,textarea)]:[background:#fff]
    [&_:is(input,select,textarea)]:text-[#181818] [&_:is(input,select,textarea)]:[font-family:inherit] [&_:is(input,select,textarea)]:text-[14px] [&_:is(input,select,textarea)]:[font-style:inherit] [&_:is(input,select,textarea)]:font-normal [&_:is(input,select,textarea)]:[font-stretch:inherit] [&_:is(input,select,textarea)]:[font-variant:inherit] [&_:is(input,select,textarea)]:[outline-style:none]
    [&_:is(input,select,textarea)]:[outline-width:medium] [&_:is(input,select,textarea)]:[outline-color:currentColor] [&_:is(input,select,textarea)]:[transition:border-color_150ms,_box-shadow_150ms] [&_:is(input,select,textarea):focus]:border-[#98c398] [&_:is(input,select,textarea):focus]:[box-shadow:0_0_0_3px_#edf7ed] [&_:is(input,select,textarea):disabled]:[background:#f7f8fa] [&_:is(input,select,textarea)[aria-invalid=true]]:border-[#cd7d8e] [&_:is(input,textarea)::placeholder]:text-[#686868]`,
  requiredNote:
    "ui-requiredNote [&_span]:text-[#686868] [&_span]:font-medium mx-0 mt-0 mb-[18px] text-[#686868] text-[11px]",
  wideField: "ui-wideField [&.ui-wideField]:col-span-full",
  fieldHint:
    "ui-fieldHint block text-[11px] font-normal leading-[1.8] text-[#686868]",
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
