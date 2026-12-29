package __PKG__.tvb;

import __PKG__.R;

/** Daily TV time. Pure arithmetic so it can be tested. */
public final class Limit {
    /** State: {day, usedSeconds, limitMinutes, extraMinutes}. Returns seconds left; a new day starts from zero. */
    /** Is minute-of-day m inside from..to? The window may cross midnight; from<0 means off. */
    public static boolean inWindow(int m,int from,int to){
        if(from<0||to<0||from==to) return false;
        return from<to?m>=from&&m<to:m>=from||m<to;
    }
    public static long left(long[] s,long today,int add){
        if(s[0]!=today){ s[0]=today; s[1]=0; s[3]=0; }
        s[1]+=add;
        return (s[2]+s[3])*60-s[1];
    }
}
