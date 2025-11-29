let a = Number(prompt("Nhập điểm bài kiểm tra : "));
let b = Number(prompt("Nhập điểm bài kiểm tra giữa kỳ : "));
let c = Number(prompt("Nhập điểm bài kiểm tra cuối kỳ : "));
let total = (a + b + c) / 3;
if (total < 5) {
  console.log("Bạn xếp loại học lực yếu.");
} else if (total >= 5 && total <= 6.4) {
  console.log("Bạn xếp loại học lực trung bình.");
} else if (total >= 6.5 && total <= 7.9) {
  console.log("Bạn xếp loại học lực khá.");
} else if (total >= 8.0 && total <= 8.9) {
  console.log("Bạn xếp loại học lực giỏi.");
} else if (total >= 9.0 && total <= 10) {
  console.log("Bạn xếp loại học lực xuất sắc.");
} else {
  console.log("Vui lòng cho tôi biết điểm của bạn.");
}
