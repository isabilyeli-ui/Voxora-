#!/usr/bin/env python3
"""iPhone / iPad surumu. setup.py'ye dokunmaz; magaza (Play) kurallarinin ustune iOS farklarini ekler.
   python3 ios.py web | project | patch"""
import os, sys, re, json, plistlib, shutil
os.environ["VX_PLAY"] = "1"          # magaza surumu: kendini guncelleme ve APK paylasimi yok
import setup

ADI = "com.voxora.dunyaradyo"

def web():
    setup.web()
    p = "www/index.html"
    h = open(p, encoding="utf-8").read()
    # App Store: baska platform adlari ve APK sozu gorunmemeli
    for a, b in [("Güncellemeler Play Store’dan gelir.", "Güncellemeler App Store’dan gelir."),
                 ("Voxora APK uygulamasında", "Voxora uygulamasında"),
                 ("APK uygulamasında", "uygulamada"), ("Voxora APK uygulamasında", "Voxora uygulamasında"),
                 (" (APK)", ""), ("yalnızca APK", "yalnızca uygulama"), ("APK gerek", "Uygulama gerek"),
                 ('? "APK" : "Tarayıcı"', '? "iPhone" : "Tarayıcı"')]:
        h = h.replace(a, b)
    h = h.replace("APK’da", "uygulamada")
    h = re.sub(r"(?<![A-Za-z0-9+/=_])APK(?![A-Za-z0-9+/=_])", "app", h)   # kalan ceviriler (base64 bloklarina dokunmaz)
    # Android ana ekran widget'lari iPhone'da yok
    # Hakkinda: baska platform adi ve indirme sitesi iPhone'da gorunmesin
    for a, b in [('<a href="https://voxora-app.github.io/indir/" target="_blank" rel="noopener">Web sitemiz</a>', ""),
                 ("Windows masaüstü görünümü; telefondan", "Telefondan"),
                 ("Widget ve arka planda çalma", "Arka planda çalma")]:
        assert a in h, "hakkinda: " + a[:30]
        h = h.replace(a, b)
    a = '["widget ana ekran kisayol",0,'
    assert a in h, "widget arama kaydi"
    h = h.replace(a, '["__ios_yok__",1,', 1)
    # "Voxora'da neler var": iPhone'da olmayan ozellikler listelenmesin
    a = 'return !(gizli()&&/^TV Box/.test(x[0]));'
    assert a in h, "ozellik listesi"
    h = h.replace(a, 'return !/^(TV Box|Widget|Ses tuşuyla)/.test(x[0]);')
    h = h.replace("<head>", "<head><script>window.VX_IOS=1</script>", 1)
    k = h.rindex("</body>")
    h = h[:k] + """<script>/* vx-ios */
(function(){ try{ for(var i=SETS.length-1;i>=0;i--) if(SETS[i]&&SETS[i].id==="widget") SETS.splice(i,1); }catch(e){} })();
</script>
""" + h[k:]
    open(p, "w", encoding="utf-8").write(h)

def project():
    setup.project()
    j = json.load(open("package.json"))
    j["dependencies"].pop("@capacitor/android", None)
    j["dependencies"]["@capacitor/ios"] = "^6.0.0"
    json.dump(j, open("package.json", "w"), indent=1)
    c = json.load(open("capacitor.config.json", encoding="utf-8"))
    c.pop("android", None)
    c["appId"] = ADI                     # Apple'da eski kimlik musait degil; Android degismez
    c["server"] = {"cleartext": True}
    c["ios"] = {"contentInset": "never", "backgroundColor": "#0d1118"}
    json.dump(c, open("capacitor.config.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

def patch():
    app = "ios/App/App"
    pl = app + "/Info.plist"
    d = plistlib.load(open(pl, "rb"))
    d["CFBundleDisplayName"] = "Voxora"
    d["CFBundleDevelopmentRegion"] = "tr"
    d["UIBackgroundModes"] = ["audio"]                       # ekran kapaliyken radyo surer
    d["ITSAppUsesNonExemptEncryption"] = False
    d["UIStatusBarStyle"] = "UIStatusBarStyleLightContent"     # koyu zeminde beyaz saat
    d["UIViewControllerBasedStatusBarAppearance"] = False
    # kullanicinin kendi listesi ve radyo yayinlari cogunlukla http
    d["NSAppTransportSecurity"] = {"NSAllowsArbitraryLoads": True}
    d["NSLocationWhenInUseUsageDescription"] = "Bulunduğunuz şehrin hava durumu ve yakındaki radyolar için kullanılır."
    d["NSCameraUsageDescription"] = "TV ekranındaki karekodu okutup telefonu kumanda yapmak için kullanılır."
    d["NSMicrophoneUsageDescription"] = "Sesli arama ve sesli komut için kullanılır."
    d["NSSpeechRecognitionUsageDescription"] = "Söylediğinizi arama metnine çevirmek için kullanılır."
    d["NSLocalNetworkUsageDescription"] = "Aynı Wi-Fi'deki televizyonu kumanda etmek için kullanılır."
    plistlib.dump(d, open(pl, "wb"))
    # arka planda ses: oturum "playback"
    ad = app + "/AppDelegate.swift"
    s = open(ad, encoding="utf-8").read()
    s = s.replace("import Capacitor\n", "import Capacitor\nimport AVFoundation\n", 1)
    s, n = re.subn(r"(didFinishLaunchingWithOptions[^\n]*\{\n)", lambda m: m.group(1) +
        "        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .default)\n        try? AVAudioSession.sharedInstance().setActive(true)\n", s, count=1)
    assert n == 1 and "import AVFoundation" in s, "AppDelegate"
    # web gorunumu saat ve kameranin ALTINDAN baslasin (ustteki dugmeler arkada kalmasin)
    s = s.replace("import Capacitor\n", "import Capacitor\nimport WebKit\n", 1) + """
class VxViewController: CAPBridgeViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        guard let web = self.webView else { return }
        let zemin = UIView(frame: UIScreen.main.bounds)
        zemin.backgroundColor = UIColor(red: 13/255, green: 17/255, blue: 24/255, alpha: 1)
        self.view = zemin
        web.translatesAutoresizingMaskIntoConstraints = false
        zemin.addSubview(web)
        NSLayoutConstraint.activate([
            web.topAnchor.constraint(equalTo: zemin.safeAreaLayoutGuide.topAnchor),
            web.bottomAnchor.constraint(equalTo: zemin.bottomAnchor),
            web.leadingAnchor.constraint(equalTo: zemin.leadingAnchor),
            web.trailingAnchor.constraint(equalTo: zemin.trailingAnchor)
        ])
    }
}
"""
    open(ad, "w", encoding="utf-8").write(s)
    sb = app + "/Base.lproj/Main.storyboard"
    t = open(sb, encoding="utf-8").read()
    t, n = re.subn('customClass="CAPBridgeViewController" customModule="Capacitor"',
                   'customClass="VxViewController" customModule="App" customModuleProvider="target"', t)
    assert n == 1, "storyboard"
    open(sb, "w", encoding="utf-8").write(t)
    # simge (saydamliksiz) ve acilis ekrani
    ic = app + "/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png"
    assert os.path.exists(ic), ic
    setup.note_icon(1024, 0.52).convert("RGB").save(ic)
    from PIL import Image
    zemin = Image.new("RGB", (2732, 2732), (13, 17, 24))
    logo = setup.note_icon(512, 0.52, circle=True).convert("RGBA")
    zemin.paste(logo, (1110, 1110), logo)
    sp = app + "/Assets.xcassets/Splash.imageset"
    for f in os.listdir(sp):
        if f.endswith(".png"): zemin.save(os.path.join(sp, f))
    # Apple Nisan 2027'den itibaren en az iOS 15 istiyor (ITMS-90068)
    for yol, eski, yeni in (("ios/App/Podfile", r"platform :ios, '[0-9.]+'", "platform :ios, '15.0'"),
                            ("ios/App/App.xcodeproj/project.pbxproj", r"IPHONEOS_DEPLOYMENT_TARGET = [0-9.]+;", "IPHONEOS_DEPLOYMENT_TARGET = 15.0;")):
        t = open(yol, encoding="utf-8").read()
        t, n = re.subn(eski, yeni, t)
        assert n, yol
        open(yol, "w", encoding="utf-8").write(t)
    print("ios hazir")

if __name__ == "__main__":
    {"web": web, "project": project, "patch": patch}[sys.argv[1]]()
    print("tamam:", sys.argv[1])
