import { Composition, Folder } from "remotion";
import { CodePanel } from "./CodePanel";
import { EventLoop, DURATION } from "./EventLoop";
import { AsyncAwait, ADURATION } from "./AsyncAwait";
import {
  AsyncEvolution,
  ShortEvolutionHell,
  ShortEvolutionFix,
  ShortEvolutionFull,
  ADURATION as EVOLUTION_DURATION,
} from "./AsyncEvolution";
import {
  ScopeClosures,
  ShortScopeRooms,
  ShortScopeClosure,
  ShortScopeFull,
  VA_FRAMES,
  VB_FRAMES,
  ADURATION as SCOPE_DURATION,
} from "./ScopeClosures";
import {
  ScopeClosuresV2,
  ShortScopeRoomsV2,
  ShortScopeClosureV2,
  ShortScopeFullV2,
  ShortScopeFBV2,
  FB_FRAMES_V2,
  VA_FRAMES as VA_FRAMES_V2,
  VB_FRAMES as VB_FRAMES_V2,
  ADURATION as SCOPE_DURATION_V2,
} from "./ScopeClosuresV2";
import {
  V6Film,
  V6ShortFirst,
  V6ShortSecond,
  V6ShortFull,
  DUR_FILM as V6_DURATION,
  DUR_FIRST as V6_FIRST,
  DUR_SECOND as V6_SECOND,
} from "./videos/video-6-use-state/Film";
import { V7Film, DUR_FILM as V7_DURATION } from "./videos/video-7-http/Film";
import {
  V7ShortDns,
  V7ShortTcp,
  V7ShortLatency,
  DUR_DNS as V7S_DNS,
  DUR_TCP as V7S_TCP,
  DUR_LATENCY as V7S_LATENCY,
} from "./videos/video-7-shorts/Film";
import { DUR_HOIST, ShortHoist } from "./videos/shorts/hoist/Film";
import { DUR_SORT, ShortSort } from "./videos/shorts/sort/Film";
import { DUR_TOFIXED, ShortToFixed } from "./videos/shorts/tofixed/Film";
import { DUR_COERCE, ShortCoerce } from "./videos/shorts/coerce/Film";
import { DUR_NAN, ShortNan } from "./videos/shorts/nan/Film";
import { DUR_OBJ, ShortObj } from "./videos/shorts/obj/Film";
import { DUR_JSTS, ShortJsts } from "./videos/shorts/jsts/Film";
import { DUR_SQL, ShortSql } from "./videos/shorts/sql/Film";
import { DUR_TOFIXED2, ShortToFixed2 } from "./videos/shorts/tofixed2/Film";
import { DUR_EQ, ShortEq } from "./videos/shorts/eq/Film";
import { DUR_REMOVE, ShortRemove } from "./videos/shorts/remove/Film";
import {
  ChannelBanner,
  ThumbFunctionExec,
  ThumbEventLoop,
  ThumbAsyncAwait,
  ThumbEvolution,
  ThumbScope,
  ThumbUseState,
  ThumbHttp,
  ProfileMark,
  VideoWatermark,
} from "./PublishArt";
import {
  ShortCPrintsBeforeB,
  ShortAsyncFull,
  ShortHookLatch,
  ShortQueueJump,
  ShortTimeoutRace,
  ShortFunctionExec,
} from "./Shorts";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="CodeFlow-Visuals">
      <Composition
        id="CodePanel"
        component={CodePanel}
        durationInFrames={1076}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* Video #2 — placeholder duration until narration WAV is measured */}
      <Composition
        id="EventLoop"
        component={EventLoop}
        durationInFrames={DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* Video #3 — async/await deep dive, suspension-hook mechanic */}
      <Composition
        id="AsyncAwait"
        component={AsyncAwait}
        durationInFrames={ADURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* Video #4 — the evolution of async: callbacks → promises → await */}
      <Composition
        id="AsyncEvolution"
        component={AsyncEvolution}
        durationInFrames={EVOLUTION_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Folder name="Shorts">
        <Composition
          id="ShortCPrintsBeforeB"
          component={ShortCPrintsBeforeB}
          durationInFrames={1634}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortHookLatch"
          component={ShortHookLatch}
          durationInFrames={775}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortAsyncFull"
          component={ShortAsyncFull}
          durationInFrames={5346}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortQueueJump"
          component={ShortQueueJump}
          durationInFrames={1672}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortTimeoutRace"
          component={ShortTimeoutRace}
          durationInFrames={1494}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortFunctionExec"
          component={ShortFunctionExec}
          durationInFrames={1072}
          fps={30}
          width={1080}
          height={1920}
        />
        {/* Video #4 verticals — measured windows from the same timeline */}
        <Composition
          id="ShortEvolutionHell"
          component={ShortEvolutionHell}
          durationInFrames={1307}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortEvolutionFix"
          component={ShortEvolutionFix}
          durationInFrames={1657}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortEvolutionFull"
          component={ShortEvolutionFull}
          durationInFrames={2964}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      <Folder name="Scope-Closures">
        <Composition
          id="ScopeClosures"
          component={ScopeClosures}
          durationInFrames={SCOPE_DURATION}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="ShortScopeRooms"
          component={ShortScopeRooms}
          durationInFrames={VA_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortScopeClosure"
          component={ShortScopeClosure}
          durationInFrames={VB_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortScopeFull"
          component={ShortScopeFull}
          durationInFrames={SCOPE_DURATION}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      {/* Video #5 v2 — "Deep Current" rebuild (sample-inspired system, own design) */}
      <Folder name="Scope-Closures-V2">
        <Composition
          id="ScopeClosuresV2"
          component={ScopeClosuresV2}
          durationInFrames={SCOPE_DURATION_V2}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="ShortScopeRoomsV2"
          component={ShortScopeRoomsV2}
          durationInFrames={VA_FRAMES_V2}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortScopeClosureV2"
          component={ShortScopeClosureV2}
          durationInFrames={VB_FRAMES_V2}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortScopeFullV2"
          component={ShortScopeFullV2}
          durationInFrames={SCOPE_DURATION_V2}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortScopeFBV2"
          component={ShortScopeFBV2}
          durationInFrames={FB_FRAMES_V2}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      {/* Video #7 — "How an HTTP Request Travels" */}
      <Folder name="Video-7-HTTP">
        <Composition
          id="V7Film"
          component={V7Film}
          durationInFrames={V7_DURATION}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>
      <Folder name="Video-7-Shorts">
        <Composition
          id="V7ShortDns"
          component={V7ShortDns}
          durationInFrames={V7S_DNS}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="V7ShortTcp"
          component={V7ShortTcp}
          durationInFrames={V7S_TCP}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="V7ShortLatency"
          component={V7ShortLatency}
          durationInFrames={V7S_LATENCY}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      {/* Short 4 — hoisting, built to the short-form-video skill */}
      <Folder name="Shorts-Concept">
        <Composition
          id="ShortHoist"
          component={ShortHoist}
          durationInFrames={DUR_HOIST}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortSort"
          component={ShortSort}
          durationInFrames={DUR_SORT}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortToFixed"
          component={ShortToFixed}
          durationInFrames={DUR_TOFIXED}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortCoerce"
          component={ShortCoerce}
          durationInFrames={DUR_COERCE}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortNan"
          component={ShortNan}
          durationInFrames={DUR_NAN}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortObj"
          component={ShortObj}
          durationInFrames={DUR_OBJ}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortJsts"
          component={ShortJsts}
          durationInFrames={DUR_JSTS}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortSql"
          component={ShortSql}
          durationInFrames={DUR_SQL}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortToFixed2"
          component={ShortToFixed2}
          durationInFrames={DUR_TOFIXED2}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortEq"
          component={ShortEq}
          durationInFrames={DUR_EQ}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ShortRemove"
          component={ShortRemove}
          durationInFrames={DUR_REMOVE}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      {/* Video #6 — "Why useState Remembers" — kit-style modular build */}
      <Folder name="Video-6-Use-State">
        <Composition
          id="V6Film"
          component={V6Film}
          durationInFrames={V6_DURATION}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="V6ShortFirst"
          component={V6ShortFirst}
          durationInFrames={V6_FIRST}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="V6ShortSecond"
          component={V6ShortSecond}
          durationInFrames={V6_SECOND}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="V6ShortFull"
          component={V6ShortFull}
          durationInFrames={V6_DURATION}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      <Folder name="Publish-Kit">
        <Composition
          id="ChannelBanner"
          component={ChannelBanner}
          durationInFrames={1}
          fps={30}
          width={2560}
          height={1440}
        />
        <Composition
          id="ThumbFunctionExec"
          component={ThumbFunctionExec}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="ThumbEventLoop"
          component={ThumbEventLoop}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="ThumbAsyncAwait"
          component={ThumbAsyncAwait}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="ThumbEvolution"
          component={ThumbEvolution}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="ThumbScope"
          component={ThumbScope}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="ThumbUseState"
          component={ThumbUseState}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="ThumbHttp"
          component={ThumbHttp}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="ProfileMark"
          component={ProfileMark}
          durationInFrames={1}
          fps={30}
          width={800}
          height={800}
        />
        <Composition
          id="VideoWatermark"
          component={VideoWatermark}
          durationInFrames={1}
          fps={30}
          width={150}
          height={150}
        />
      </Folder>
    </Folder>
  );
};