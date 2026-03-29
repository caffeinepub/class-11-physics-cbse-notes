import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import List "mo:core/List";

actor {
  type ChapterProgress = {
    chapterName : Text;
    studied : Bool;
  };

  let chapterProgress : List.List<ChapterProgress> = List.empty();
  let chapters = [ "Physical World", "Units and Measurements", "Motion in a Straight Line", "Motion in a Plane", "Laws of Motion", "Work, Energy and Power", "System of Particles and Rotational Motion", "Gravitation", "Mechanical Properties of Solids", "Mechanical Properties of Fluids", "Thermal Properties of Matter", "Thermodynamics", "Kinetic Theory", "Oscillations", "Waves" ];

  chapterProgress.addAll(chapters.values().map(func(chapter) { { chapterName = chapter; studied = false } }));

  var dailyStudyGoal = 3;
  var currentStreak = 0;
  var lastStudiedDay : ?Time.Time = null;

  public shared ({ caller }) func toggleChapterStudied(chapterName : Text) : async Bool {
    let chapterProgressArray = chapterProgress.toArray();
    let studyChapterIndex = chapterProgressArray.findIndex(func(chapter) { chapter.chapterName == chapterName });

    switch (studyChapterIndex) {
      case (?index) {
        let chapter = chapterProgressArray[index];
        let newChapter = {
          chapterName = chapter.chapterName;
          studied = not chapter.studied;
        };
        chapterProgress.clear();
        let newChapterProgress = chapterProgressArray.enumerate().map(func((i, c)) { if (i == index) { newChapter } else { c } });
        chapterProgress.addAll(newChapterProgress);
        updateStreak();
        true;
      };
      case (null) { false };
    };
  };

  func updateStreak() {
    let today = Time.now();
    if (chapterStudiedToday()) {
      switch (lastStudiedDay) {
        case (null) {
          currentStreak += 1;
        };
        case (?lastDay) {
          if (isConsecutiveDay(lastDay, today)) {
            currentStreak += 1;
          } else if (not isSameDay(lastDay, today)) {
            currentStreak := 1;
          };
        };
      };
      lastStudiedDay := ?today;
    };
  };

  func chapterStudiedToday() : Bool {
    let today = Time.now();
    chapterProgress.toArray().findIndex(func(chapter) { chapter.studied and isSameDay(today, Time.now()) }).isSome();
  };

  func isConsecutiveDay(previousDay : Time.Time, currentDay : Time.Time) : Bool {
    let secondsInDay = 86400_000_000_000;
    currentDay - previousDay == secondsInDay;
  };

  func isSameDay(time1 : Time.Time, time2 : Time.Time) : Bool {
    let secondsInDay = 86400_000_000_000;
    time1 / secondsInDay == time2 / secondsInDay;
  };

  public query ({ caller }) func getChapterProgress() : async [ChapterProgress] {
    chapterProgress.toArray();
  };

  public query ({ caller }) func getDailyStudyGoal() : async Nat {
    dailyStudyGoal;
  };

  public shared ({ caller }) func setDailyStudyGoal(goal : Nat) : async () {
    dailyStudyGoal := goal;
  };

  public query ({ caller }) func getCurrentStreak() : async Nat {
    currentStreak;
  };
};
