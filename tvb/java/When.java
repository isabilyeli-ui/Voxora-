package __PKG__.tvb;

import __PKG__.R;

import java.util.Calendar;

/** The next time a planned message is due. */
public final class When {
    static final long LATE=24L*60*60*1000; // a missed one-time message is still shown for a day
    /** repeat: once, day, week, month, year. Returns 0 when there is nothing left to do. */
    public static long next(long at,String repeat,long now){
        if(at>now) return at;
        if(repeat.equals("once")) return now-at<=LATE?now+15000:0;
        Calendar c=Calendar.getInstance(); c.setTimeInMillis(at);
        int field=repeat.equals("year")?Calendar.YEAR:repeat.equals("month")?Calendar.MONTH:Calendar.DATE, step=repeat.equals("week")?7:1;
        for(int k=1;k<40000;k++){
            Calendar n=(Calendar)c.clone(); n.add(field,step*k); // always from the first date, so 29 February stays put
            if(n.getTimeInMillis()>now) return n.getTimeInMillis();
        }
        return 0;
    }
}
