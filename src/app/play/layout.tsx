import { MatchOptionsProvider } from "@/entities/match/model/MatchOptionsContext";
import PlayTopbar from "@/widgets/shared-components/PlayTopbar";

export default function PlayLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <MatchOptionsProvider> 
      <div className="flex flex-col flex-1 h-full w-full items-center">
        <PlayTopbar />
        <div className="flex-1 w-full">
          {children}
        </div>
      </div>
    </MatchOptionsProvider> 
  )
}