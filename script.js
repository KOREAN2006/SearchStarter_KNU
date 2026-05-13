/* SETTING PART */
const colorNameArr = [ "back color", "front color", "text color" ];
let siteArr = [];
let basicColorArr = [];
let multiOpenerArr = [];

settingSiteArr();
settingBasicColorArr();
settingMultiOpenerArr();

colorNameArr.forEach((inStr, index) => {
  document.querySelector("#colorBox").innerHTML += `<input type="color" data-css-name="${"--" + inStr.replaceAll(' ', '-')}" value="${basicColorArr[0][index+1]}" class="colorBtn" title="${inStr}" alt="${inStr}">`;
}); /* 각 색 변경 도구 추가 */
document.querySelectorAll(".colorBtn").forEach(aColorBtn => aColorBtn.addEventListener("input", e => document.documentElement.style.setProperty(aColorBtn.dataset.cssName, e.target.value)));
document.querySelector("#basicColor").addEventListener("change", e => resetColor(Number(e.target.value)));

resetColor(0);

/* FUNCTION PART */
function resetColor(arrIndex){
  document.querySelectorAll(".colorBtn").forEach((aColorBtn, index) => {
    document.documentElement.style.setProperty(aColorBtn.dataset.cssName, basicColorArr[arrIndex][index + 1]);
    aColorBtn.value = basicColorArr[arrIndex][index + 1];
  });
} /* 테마 변경에 따른 색 조절 */
function doSearch(arrIndex){
  const temp = encodeURIComponent(document.querySelector("#search").value);
  window.open(`${siteArr[arrIndex].mainLink}${temp ? siteArr[arrIndex].queryLink + temp : ""}`);
} /* 검색 결과에 대한 창 열기 */
function doMultiOpen(arrIndex){
  multiOpenerArr[arrIndex].link.forEach(aLink => {
    window.open(aLink);
  });
} /* 등록된 여러 창 열기 */

function doCommand(){
  const command = document.querySelector("#command").value.split(' ').filter(Boolean);
  let msg = "parameter error";
  if(command[0] === "reset"){
    localStorage.clear();
    settingSiteArr();
    settingBasicColorArr();
    settingMultiOpenerArr();
    document.querySelector("#command").value = "";
    return "success reset";
  } /* 초기화 */
  if(command[0] === "design"){
    if(command[1]){
      const delectColorIndex = basicColorArr.findIndex(aBasicColor => aBasicColor[0] === command[1]);
      if(delectColorIndex === -1){
        let arr = [];
        document.querySelectorAll(".colorBtn").forEach(aColorBtn => {
          arr.push(aColorBtn.value);
        });
        basicColorArr.push([ command[1], ...arr ]);
        msg = `success add design ${command[1]}`;
      }else if(basicColorArr[2]){
        basicColorArr.splice(delectColorIndex, 1);
        msg = `success remove design ${command[1]}`;
      }else{
        return msg;
      }
      localStorage.setItem("localBasicColorArrJSON", JSON.stringify(basicColorArr));
      settingBasicColorArr();
    }
    document.querySelector("#command").value = "";
    return msg;
  } /* 디자인 조합 저장 또는 삭제 */
  if(command[0] === "engine"){
    if(command[1]){
      const delectSiteIndex = siteArr.findIndex(aSite => aSite.name === command[1]);
      if(delectSiteIndex === -1){
        if(command[3]){
          let obj = {};
          obj.name = command[1];
          obj.mainLink = command[2];
          obj.queryLink = command[3];
          if(command[4]){
            obj.buttonImage = command[4];
          }
          siteArr.push(obj);
          msg = `success add engine ${command[1]}`;
        }else{
          return msg;
        }
      }else{
        siteArr.splice(delectSiteIndex, 1);
        msg = `success remove engine ${command[1]}`;
      }
      localStorage.setItem("localSiteArrJSON", JSON.stringify(siteArr));
      settingSiteArr();
    }
    document.querySelector("#command").value = "";
    return msg;
  } /* 사이트 저장 또는 삭제 */
  if(command[0] === "opener"){
    if(command[1]){
      const delectSiteIndex = multiOpenerArr.findIndex(aMultiOpener => aMultiOpener.name === command[1]);
      if(delectSiteIndex === -1){
        if(command[3]){
          let obj = {};
          obj.name = command[1];
          if(command[2][0] === '#'){
            obj.backgroundType = "color";
          }else if(command[2] === "none"){
            obj.backgroundType = "none";
          }else{
            obj.backgroundType = "image";
          }
          obj.background = command[2];
          obj.link = [...command].slice(3, command.length);
          multiOpenerArr.push(obj);
          msg = `success add opener ${command[1]}`;
        }else{
          return msg;
        }
      }else{
        multiOpenerArr.splice(delectSiteIndex, 1);
        msg = `success remove opener ${command[1]}`;
      }
      localStorage.setItem("localMultiOpenerArrJSON", JSON.stringify(multiOpenerArr));
      settingMultiOpenerArr();
    }
    document.querySelector("#command").value = "";
    return msg;
  } /* 멀티 오프너 저장 또는 삭제 */
  document.querySelector("#command").value = "";
  return "undefined command";
} /* 명령어 처리 */

function settingBasicColorArr(){
  const localBasicColorArr = localStorage.getItem("localBasicColorArrJSON");
  basicColorArr = localBasicColorArr !== null ? JSON.parse(localBasicColorArr) : firstBasicColorArr;
  document.querySelector("#basicColor").innerHTML = basicColorArr.map((inArr, index) => `<option value="${index}">${inArr[0]}</option>`).join("");
} /* 각 테마 옵션 추가 */
function settingSiteArr(){
  const localSiteArr = localStorage.getItem("localSiteArrJSON");
  siteArr = localSiteArr !== null ? JSON.parse(localSiteArr) : firstSiteArr;
  document.querySelector("#siteBox").innerHTML = siteArr.map((inArr, index) => `<button class="btn barStyle" onclick="doSearch(${index})" style="background-image: url('${inArr.buttonImage ? inArr.buttonImage : "https://www.google.com/s2/favicons?sz=256&domain_url=" + inArr.mainLink}');" title="${inArr.name}\n${inArr.mainLink}\n${inArr.mainLink + inArr.queryLink + "SEARCH"}" alt="${inArr.name}"></button>`).join("");
} /* 각 사이트 버튼 추가 */
function settingMultiOpenerArr(){
  const localMultiOpenerArr = localStorage.getItem("localMultiOpenerArrJSON");
  multiOpenerArr = localMultiOpenerArr !== null ? JSON.parse(localMultiOpenerArr) : [];
  document.querySelector("#multiOpenerBox").innerHTML = multiOpenerArr.map((inArr, index) => `<button class="boxStyle" onclick="doMultiOpen(${index})" style="${inArr.backgroundType === "none" ? "" : inArr.backgroundType === "color" ? `background-color: ${inArr.background};` : `background-image: url(${inArr.background});`}" title="${[ inArr.name, ...inArr.link ].join('\n')}" alt="${inArr.name}"><span>${inArr.name}</span></button>`).join("");
} /* 각 멀티 오프너 추가 */

function msgShow(msg){
  document.querySelector("#commandText").innerHTML = msg;
}
function msgHide(msg){
  document.querySelector("#commandText").innerHTML = "";
}