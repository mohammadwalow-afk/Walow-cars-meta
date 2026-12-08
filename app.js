// app.js - القطعة الأولى: الأزرار الثلاثة
window.toggleMode = function(){
  var b = document.body;
  if(b.style.background === "rgb(241, 245, 249)"){
    b.style.background = "#050a14"; b.style.color = "#f1f5f9";
    alert("تم: الوضع الليلي");
  } else {
    b.style.background = "#f1f5f9"; b.style.color = "#111827";
    document.querySelectorAll('.card').forEach(function(c){ c.style.background = "#ffffff"; c.style.color = "#111827"; });
    alert("تم: صار نهاري أبيض");
  }
};
window.backupData = function(){
  var t = "نسخة Walow\nالزبائن: " + (localStorage.getItem("walow_customers") || "[]");
  var blob = new Blob([t], {type:"text/plain;charset=utf-8"});
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "walow-backup.txt";
  a.click();
  alert("تم تحميل ملف walow-backup.txt");
};
window.voiceSearch = function(){
  var c = prompt("اكتب رمز العطل، مثال: P0300");
  if(!c) return;
  var m = c.toUpperCase().match(/[PCBU]\d{4}/);
  if(m){ document.getElementById('codeInput').value = m[0]; searchCode(); }
  else { alert("اكتب هكذا: P0300"); }
};
