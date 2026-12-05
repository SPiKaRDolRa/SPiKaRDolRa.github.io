import type { DiagramKind } from "@/content/site";
import { Laptop, Monitor, Phone } from "./Devices";
import { AgentScreen, DesignSystemScreen, WallDemoScreen, WallScreen } from "./DesktopScreens";
import { AdminConsoleScreen, JobBoardPhoneScreen, JobBoardScreen, JobpostScreen } from "./DayworkScreens";
import { LiffCaseScreen, LineChatScreen, PhoneCamerasScreen, PhoneLiveScreen, PhoneMapScreen } from "./PhoneScreens";

// Device compositions: the hero shot and one "product shot" per project card.

/** Hero: a monitor running the video wall, with the mobile app in front of it. */
export function HeroShowcase({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className="relative mx-auto w-full max-w-[44rem] pt-[2%]">
      <Monitor className="ml-auto w-[90%]">
        <WallScreen />
      </Monitor>
      <Phone className="float-y absolute bottom-[1%] left-0 w-[23%]">
        <PhoneLiveScreen />
      </Phone>
    </div>
  );
}

/** The device shot shown on a project card. Phones are allowed to run off the bottom edge. */
export function ProjectShowcase({ kind, label }: { kind: DiagramKind; label: string }) {
  switch (kind) {
    case "mobile":
      return (
        <div role="img" aria-label={label} className="flex h-full w-full items-start justify-center gap-[3.5%] pt-[6%] md:gap-[2.5%] md:pt-[3.5%]">
          <Phone className="mt-[7%] w-[24%] md:mt-[4%] md:w-[16%]">
            <PhoneMapScreen />
          </Phone>
          <Phone className="w-[27%] md:w-[18%]">
            <PhoneLiveScreen />
          </Phone>
          <Phone className="mt-[7%] w-[24%] md:mt-[4%] md:w-[16%]">
            <PhoneCamerasScreen />
          </Phone>
        </div>
      );
    case "line":
      return (
        <div role="img" aria-label={label} className="flex h-full w-full items-start justify-center gap-[7%] pt-[4.5%]">
          <Phone ui="light" className="w-[25%]">
            <LineChatScreen />
          </Phone>
          <Phone ui="light" className="mt-[4%] w-[25%]">
            <LiffCaseScreen />
          </Phone>
        </div>
      );
    case "design-system":
      return (
        <div role="img" aria-label={label} className="flex h-full w-full items-center justify-center">
          <Laptop className="w-[84%]">
            <DesignSystemScreen />
          </Laptop>
        </div>
      );
    case "agent":
      return (
        <div role="img" aria-label={label} className="flex h-full w-full items-center justify-center">
          <Laptop className="w-[84%]">
            <AgentScreen />
          </Laptop>
        </div>
      );
    case "job-board":
      return (
        <div role="img" aria-label={label} className="relative flex h-full w-full items-center justify-center pt-[2%]">
          <Laptop className="w-[78%] md:w-[60%]">
            <JobBoardScreen />
          </Laptop>
          <Phone ui="light" className="float-y absolute bottom-[7%] right-[4%] w-[19%] md:right-[12%] md:w-[13%]">
            <JobBoardPhoneScreen />
          </Phone>
        </div>
      );
    case "employer":
      return (
        <div role="img" aria-label={label} className="flex h-full w-full items-center justify-center">
          <Laptop className="w-[84%]">
            <JobpostScreen />
          </Laptop>
        </div>
      );
    case "hr-admin":
      return (
        <div role="img" aria-label={label} className="flex h-full w-full items-center justify-center pt-[3%]">
          <Monitor className="w-[76%]">
            <AdminConsoleScreen />
          </Monitor>
        </div>
      );
    case "video-wall":
      return (
        <div role="img" aria-label={label} className="flex h-full w-full items-center justify-center pt-[3%]">
          <Monitor className="w-[74%]">
            <WallDemoScreen />
          </Monitor>
        </div>
      );
  }
}
