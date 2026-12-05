# VoiceOver Analyse
Die Analyse wurde auf einem MacBook mithilfe von VoiceOver ausgeführt.

## Findings

### Allgemeines
Zuallererst wird mit "VoiceOver ein" bekannt gegeben, dass die Sprachaussgabe nun aktiv ist. Danach wird der Titel der Seite vorgelesen, gefolgt von der Browserauswahl (z.B. Google Chrome) und dem aktuellen Fenster auf der Website (z.B. Home). Außerdem gibt es einen Hinweis auf den Tastaturfokus.
Wenn die Möglichkeit vorhanden ist, auf einen weiterführenden Link zu klicken, wird dies von der Sprachaussage zusammen mit der benötigten Tastenkombination bekannt gegeben.
Wenn kein Auswahlmenü bzw. Link angeklickt werden kann, wird gesagt, dass man sich auf einem Webinhalt befindet und mit der Tastenkombination aus control + option + Umschalttaste + Abwärtspfeil in den Webbereich gelangt. Nach Ausführung wird erneut der Titel und das Wort "Webinhalt" ausgesprochen. Der tatsächliche Webinhalt wird hierbei nicht vorgelesen.

Bindestriche, Beistriche und Anführungszeichen werden im Gegensatz zu | "senkrechte Linie" nicht ausgesprochen.

Die Aussprache von Englischen Begriffen ist mit einem starken deutschen Akzent.

### Tastenkombinationen

**control + option + --> bzw. <--**

Mit dieser Kombination kann beispielsweise bei der Navigationbar eine Auswahl rechts oder links daneben angewählt werden. Es wird allerdings nur ausgesprochen, wie diesem Link bzw. dieser Auswahl gefolgt werden kann und nicht, wie die Optionen rechts oder Links daneben angesteuert werden können.

**control + option + Leertaste**

Dies ist die Auswahloption, um auf eine Folgeseite zu gelangen bzw. einem Link zu folgen.
Beim Test, nach dem Ausführen der Tastenkombination, bei `Mein Programm` wurden keine weiteren Informationen ausgesprochen.
Zu diesem Zeitpunkt waren keine Sessions abgespeichert. Dennoch sollte VoiceOver hier zumindest bekanngtgeben, dass `Mein Programm` zur Zeit leer ist oder keine Webinhalte vorhanden sind, weil dies sonst für sehbehinderte Menschen zu Komplikationen und Verwirrung führen kann.
Bei einem weiteren Test, um zum Inhalt von `Sessions` zu gelangen, wurde nach Ausführung der Tastenkombination, ebenfalls keine Webinhalte vorgelesen und umschrieben, obwohl hier alle 20 Sessions mit Filterauswahl angezeigt wurden. Ohne Sprachausgabe sind beeinträchtigte Menschen hier leider völlig aufgeschmissen und können jeglichen Inhalten der Seite nicht folgen bzw. auf weiterführende Links gelangen.

**control + option + U**

Im Test war die Seite `Sessions` mit allen Inhalten, ohne Filterauswahl angewählt. Das VoiceOver Menü mit unterschiedlichen Optionen zu weiterführenden Links auf der aktuellen Seite öffnet sich. Beim Vorlesen der einzelnen Linkoptionen die mit den Pfeiltasten rauf und runter angewählt werden können, wurde leider nur "Zur Session" ausgesprochen. Weitere Informationen, um welche Session es sich konkret handelt (Titel, Tag, Uhrzeit, Level) wurde nicht bekannt gegeben. Sobald einem Sessionlink gefolgt wurde, wurde ausschließlich der Websitentitel und der Sessiontitel vorglesen. Für alle weitere Informationen ist weiteres Handeln notwendig. Sehbeinträchtigte Menschen müssen sich so durch jeden einzelnen Link klicken, um weitere Informtionen zu erhalten und ggf. wieder zum Auswahlmenü zurückfinden, wenn der angeklickte Link das Interesse nicht geweckt hat. Dies ist zeitintensiv und verursacht einen höheren Aufwand als notwendig, wenn beim Rauf- und Runternavigieren der einzelnen Links bereits Hardfacts bekannt gegeben werden würden.