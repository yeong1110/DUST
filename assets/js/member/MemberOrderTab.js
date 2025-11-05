// 일반 로그인/비회원 주문조회 탭
const loginParams = new URLSearchParams(window.location.search);
const noMemberOrder = loginParams.has("noMemberOrder");
const target = document.querySelector(".xans-member-login");

if (noMemberOrder) {
	target.style.display = "none";
} else {
	target.style.display = "block";
}