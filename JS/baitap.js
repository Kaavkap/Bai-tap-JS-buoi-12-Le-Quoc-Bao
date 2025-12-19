// Bài 1

document.getElementById("button-tuyenSinh").onclick = function () {
  let diemChuan = Number(document.getElementById("diemChuan").value);
  let mon1 = Number(document.getElementById("mon1").value);
  let mon2 = Number(document.getElementById("mon2").value);
  let mon3 = Number(document.getElementById("mon3").value);

  let khuVuc = document.getElementById("khuVuc").value.toUpperCase();
  let doiTuong = Number(document.getElementById("doiTuong").value);

  let result = document.getElementById("result-tuyenSinh");

  // Kiểm tra dữ liệu hợp lệ
  if (
    isNaN(diemChuan) ||
    isNaN(mon1) ||
    isNaN(mon2) ||
    isNaN(mon3) ||
    mon1 < 0 || mon2 < 0 || mon3 < 0
  ) {
    result.innerHTML = "Vui lòng nhập điểm hợp lệ!";
    return;
  }

  // Nếu có môn 0 điểm → rớt luôn
  if (mon1 === 0 || mon2 === 0 || mon3 === 0) {
    result.innerHTML = "Thí sinh RỚT vì có môn 0 điểm.";
    return;
  }

  // Điểm ưu tiên theo khu vực
  let uuTienKhuVuc = 0;
  if (khuVuc === "A") uuTienKhuVuc = 2;
  else if (khuVuc === "B") uuTienKhuVuc = 1;
  else if (khuVuc === "C") uuTienKhuVuc = 0.5;
  else uuTienKhuVuc = 0; // X không ưu tiên

  // Điểm ưu tiên theo đối tượng
  let uuTienDoiTuong = 0;
  if (doiTuong === 1) uuTienDoiTuong = 2.5;
  else if (doiTuong === 2) uuTienDoiTuong = 1.5;
  else if (doiTuong === 3) uuTienDoiTuong = 1;
  else uuTienDoiTuong = 0;

  // Tổng điểm
  let tongDiem = mon1 + mon2 + mon3 + uuTienKhuVuc + uuTienDoiTuong;

  // Xét đậu hay rớt
  let ketQua = tongDiem >= diemChuan ? "ĐẬU" : "RỚT";

  // Hiển thị kết quả
  result.innerHTML = `
    <strong>Kết quả:</strong> ${ketQua}<br>
    Tổng điểm đạt được: <strong>${tongDiem}</strong>
  `;
};


// Bài 2

document.getElementById("button-tienDien").onclick = function () {
  let ten = document.getElementById("tenKhach").value;
  let soKw = Number(document.getElementById("soKw").value);

  let result = document.getElementById("result-tienDien");

  // Kiểm tra dữ liệu
  if (ten.trim() === "" || isNaN(soKw) || soKw <= 0) {
    result.innerHTML = "Vui lòng nhập tên và số kW hợp lệ!";
    return;
  }

  let tien = 0;

  // Tính theo bậc
  if (soKw <= 50) {
    tien = soKw * 500;
  } else if (soKw <= 100) {
    tien = 50 * 500 + (soKw - 50) * 650;
  } else if (soKw <= 200) {
    tien = 50 * 500 + 50 * 650 + (soKw - 100) * 850;
  } else if (soKw <= 350) {
    tien = 50 * 500 + 50 * 650 + 100 * 850 + (soKw - 200) * 1100;
  } else {
    tien =
      50 * 500 +
      50 * 650 +
      100 * 850 +
      150 * 1100 +
      (soKw - 350) * 1300;
  }

  result.innerHTML = `
    Khách hàng: <strong>${ten}</strong><br>
    Số kW tiêu thụ: <strong>${soKw}</strong><br>
    Tiền điện phải trả: <strong>${tien.toLocaleString()}đ</strong>
  `;
};


// Bài 3

document.getElementById("button-thueTN").onclick = function () {
  let hoTen = document.getElementById("hoTen").value;
  let tongTN = Number(document.getElementById("tongTN").value);
  let soPT = Number(document.getElementById("soNguoiPT").value);

  let result = document.getElementById("result-thueTN");

  // Validate
  if (hoTen.trim() === "" || tongTN <= 0 || soPT < 0) {
    result.innerHTML = "Vui lòng nhập đầy đủ & hợp lệ!";
    return;
  }

  // Thu nhập chịu thuế
  let thuNhapCT = tongTN - 4 - soPT * 1.6;
  if (thuNhapCT <= 0) {
    result.innerHTML = `
      Họ tên: <strong>${hoTen}</strong><br>
      Thu nhập chịu thuế: <strong>0 triệu</strong><br>
      Thuế TNCN phải trả: <strong>0 đồng</strong>
    `;
    return;
  }

  let thue = 0;

  // Tính theo bậc
  if (thuNhapCT <= 60) {
    thue = thuNhapCT * 0.05;
  } else if (thuNhapCT <= 120) {
    thue = 60 * 0.05 + (thuNhapCT - 60) * 0.10;
  } else if (thuNhapCT <= 210) {
    thue = 60 * 0.05 + 60 * 0.10 + (thuNhapCT - 120) * 0.15;
  } else if (thuNhapCT <= 384) {
    thue = 60 * 0.05 + 60 * 0.10 + 90 * 0.15 + (thuNhapCT - 210) * 0.20;
  } else if (thuNhapCT <= 624) {
    thue =
      60 * 0.05 +
      60 * 0.10 +
      90 * 0.15 +
      174 * 0.20 +
      (thuNhapCT - 384) * 0.25;
  } else if (thuNhapCT <= 960) {
    thue =
      60 * 0.05 +
      60 * 0.10 +
      90 * 0.15 +
      174 * 0.20 +
      240 * 0.25 +
      (thuNhapCT - 624) * 0.30;
  } else {
    thue =
      60 * 0.05 +
      60 * 0.10 +
      90 * 0.15 +
      174 * 0.20 +
      240 * 0.25 +
      336 * 0.30 +
      (thuNhapCT - 960) * 0.35;
  }

  result.innerHTML = `
    Họ tên: <strong>${hoTen}</strong><br>
    Thu nhập chịu thuế: <strong>${thuNhapCT.toLocaleString()} triệu</strong><br>
    Thuế TNCN phải trả: <strong>${(thue * 1_000_000).toLocaleString()} đồng</strong>
  `;
};

// bài 4

// Ẩn / hiện ô số kết nối theo loại khách hàng
document.getElementById("loaiKH").onchange = function () {
  let loaiKH = this.value;
  let soKetNoiDiv = document.getElementById("soKetNoiDiv");

  if (loaiKH === "doanhNghiep") {
    soKetNoiDiv.classList.remove("hidden");
  } else {
    soKetNoiDiv.classList.add("hidden");
  }
};

document.getElementById("button-tienCap").onclick = function () {
  let maKH = document.getElementById("maKH").value;
  let loaiKH = document.getElementById("loaiKH").value;
  let soKenh = Number(document.getElementById("soKenh").value);
  let soKetNoi = Number(document.getElementById("soKetNoi").value || 0);

  let result = document.getElementById("result-tienCap");

  // Validate
  if (maKH.trim() === "" || loaiKH === "" || soKenh < 0) {
    result.innerHTML = "Vui lòng nhập đầy đủ thông tin hợp lệ!";
    return;
  }

  let tongTien = 0;

  if (loaiKH === "nhaDan") {
    // Nhà dân
    tongTien = 4.5 + 20.5 + soKenh * 7.5;
  } else if (loaiKH === "doanhNghiep") {
    // Doanh nghiệp
    let phiKetNoi = 75;
    if (soKetNoi > 10) {
      phiKetNoi += (soKetNoi - 10) * 5;
    }

    tongTien = 15 + phiKetNoi + soKenh * 50;
  }

  result.innerHTML = `
    <strong>Mã KH:</strong> ${maKH}<br>
    <strong>Loại KH:</strong> ${loaiKH === "nhaDan" ? "Nhà dân" : "Doanh nghiệp"}<br>
    <strong>Tổng tiền cáp:</strong> ${tongTien.toLocaleString()} $
  `;
};
