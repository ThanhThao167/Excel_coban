// t: yêu cầu · o: ô cần làm · g: các bước gợi ý · k: khung công thức · b/b0: vùng điều kiện · kq: kết quả để đối chiếu
const BAI = [
 {
  "n": 1,
  "ten": "Kết quả thi tin học",
  "luuy": "",
  "tasks": [
   {
    "t": "Đối tượng: Dựa vào ký tự cuối của SBD và tra trong Bảng 1.",
    "o": "E4:E14",
    "g": [
     "Lấy kí tự cuối của SBD bằng <b>RIGHT</b>(<code>B4</code>, 1).",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A17:B21</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>E4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>E14</code>."
    ],
    "k": "=VLOOKUP(RIGHT(…, 1), …, 2, 0)",
    "kq": "E4 = <b>Học sinh</b> · E5 = <b>Sinh viên</b> · E6 = <b>Công nhân</b>"
   },
   {
    "t": "ĐTB: là trung bình 3 môn thi làm tròn đến 0.5 (VD: 7.25 → 7.5; 6.2 → 6.0)",
    "o": "I4:I14",
    "g": [
     "Tính trung bình 3 môn bằng <b>AVERAGE</b>.",
     "Mẹo làm tròn đến 0.5: nhân 2, làm tròn đến số nguyên bằng <b>ROUND</b>(…, 0), rồi chia lại cho 2.",
     "Thử với 7.25: nhân 2 được 14.5, làm tròn thành 15, chia 2 được 7.5.",
     "Nhập công thức cho ô <code>I4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>I14</code>."
    ],
    "k": "=ROUND(AVERAGE(…)*2, …)/2",
    "kq": "I4 = <b>9.0</b> · I5 = <b>8.0</b> · I6 = <b>8.5</b>"
   },
   {
    "t": "Xếp hạng: theo ĐTB từ cao xuống thấp",
    "o": "J4:J14",
    "g": [
     "Dùng hàm <b>RANK</b>(điểm cần xếp, vùng điểm của cả lớp, 0). Số 0 nghĩa là điểm cao xếp hạng 1.",
     "Vùng điểm <code>I4:I14</code> phải cố định bằng <kbd>F4</kbd>, nếu không các hạng phía dưới sẽ sai.",
     "Nhập công thức cho ô <code>J4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>J14</code>."
    ],
    "k": "=RANK(I4, …, 0)",
    "kq": "J4 = <b>1</b> · J5 = <b>4</b> · J6 = <b>2</b>"
   },
   {
    "t": "Kết quả: Nếu ĐTB&gt;=5 thì Đậu, ngược lại Rớt.",
    "o": "K4:K14",
    "g": [
     "Có 2 trường hợp nên dùng một hàm <b>IF</b>(điều kiện, giá trị khi đúng, giá trị khi sai).",
     "Điều kiện so sánh ô <code>I4</code> với 5. Chữ kết quả phải đặt trong dấu nháy kép.",
     "Nhập công thức cho ô <code>K4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>K14</code>."
    ],
    "k": "=IF(I4 >= …, \"…\", \"…\")",
    "kq": "K4 = <b>Đậu</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "E17",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Đếm số ô thỏa điều kiện: dùng hàm <b>COUNTIF</b>(vùng cần đếm, điều kiện). Vùng cần đếm là <code>K4:K14</code>."
    ],
    "k": "=COUNTIF(…, \"…\")",
    "kq": "E17 = <b>11</b>"
   },
   {
    "t": "Trích danh sách thí sinh đậu sinh trước năm 1995.",
    "o": "từ ô A32",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>M3:N4</code>, như mẫu dưới đây.",
     "Hai điều kiện phải thỏa <b>cùng lúc</b> (sinh trước 1995 <b>và</b> đậu) nên ghi trên <b>cùng một dòng</b>. Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A3:K14</code> · <i>Criteria range</i>: <code>M3:N4</code> · <i>Copy to</i>: <code>A32</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "NĂM SINH",
      "Kết quả"
     ],
     [
      "&lt;1995",
      "Đậu"
     ]
    ],
    "b0": "M3:N4",
    "kq": "trích được <b>8</b> dòng, có STT: <b>2, 3, 4, 5, 7, 8, 9, 11</b>"
   }
  ]
 },
 {
  "n": 2,
  "ten": "Bảng kê hàng nhập 06/2007",
  "luuy": "",
  "tasks": [
   {
    "t": "Tên hàng: Dựa vào Mã hàng và tra trong bảng 1",
    "o": "F4:F13",
    "g": [
     "Giá trị cần dò là cả mã hàng ở ô <code>B4</code>, không phải cắt chuỗi.",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A18:C24</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>F4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>F13</code>."
    ],
    "k": "=VLOOKUP(B4, …, …, 0)",
    "kq": "F4 = <b>Sữa bột</b> · F5 = <b>Thức ăn heo thịt</b> · F6 = <b>Hạt nhựa</b>"
   },
   {
    "t": "Loại hàng: Nếu 2 kí tự đầu là TP thì loại hàng \"Thực phẩm\", là NS thì loại hàng là \"Nông sản\" còn VT thì loại hàng là \"Vật tư\".",
    "o": "G4:G13",
    "g": [
     "Dùng hàm <b>LEFT</b>(chuỗi, 2) để lấy 2 kí tự đầu của mã hàng.",
     "Có 3 trường hợp nên lồng 2 hàm <b>IF</b>: xét TP trước, sai thì xét tiếp NS, còn lại là Vật tư.",
     "Chữ trong công thức phải đặt trong dấu nháy kép, ví dụ \"TP\".",
     "Nhập công thức cho ô <code>G4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>G13</code>."
    ],
    "k": "=IF(LEFT(…,2)=\"TP\", \"…\", IF(LEFT(…,2)=\"NS\", \"…\", \"…\"))",
    "kq": "G4 = <b>Thực phẩm</b> · G5 = <b>Nông sản</b> · G6 = <b>Vật tư</b>"
   },
   {
    "t": "Đơn giá: Dựa vào mã hàng và dò trong bảng 1",
    "o": "H4:H13",
    "g": [
     "Làm giống yêu cầu Tên hàng, cũng dò mã hàng trong Bảng 1.",
     "Chỉ khác số thứ tự cột lấy ra: đếm xem Đơn giá là cột thứ mấy trong Bảng 1.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>H4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>H13</code>."
    ],
    "k": "=VLOOKUP(B4, $A$18:$C$24, …, 0)",
    "kq": "H4 = <b>45</b> · H5 = <b>220</b> · H6 = <b>159</b>"
   },
   {
    "t": "Thành tiền: Số lượng * Đơn giá và có giảm giá 10% nếu số lượng &gt;=100",
    "o": "I4:I13",
    "g": [
     "Dùng <b>IF</b> xét số lượng có từ 100 trở lên không.",
     "Giảm 10% nghĩa là chỉ còn trả 90%: lấy số lượng * đơn giá * 90%.",
     "Không được giảm thì chỉ lấy số lượng * đơn giá.",
     "Nhập công thức cho ô <code>I4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>I13</code>."
    ],
    "k": "=IF(D4 >= …, D4*H4*…, …)",
    "kq": "I4 = <b>4,860</b> · I5 = <b>21,120</b> · I6 = <b>21,465</b>"
   },
   {
    "t": "Sắp xếp danh sách theo số lượng từ nhỏ đến lớn, nếu trùng sắp theo mã hàng.",
    "o": "A3:I13",
    "g": [
     "Chọn vùng <code>A3:I13</code>: gồm dòng tiêu đề cột và toàn bộ dữ liệu, <b>không</b> chọn các bảng phụ bên dưới.",
     "Vào <b>Data → Sort</b>, tích <b>My data has headers</b>.",
     "Dòng <i>Sort by</i>: chọn <b>Số Lượng</b>, Order: <b>Smallest to Largest</b>.",
     "Bấm <b>Add Level</b>. Dòng <i>Then by</i>: chọn <b>Mã hàng</b>, Order: <b>A to Z</b>. Bấm OK."
    ],
    "kq": "Cột STT từ trên xuống: <b>5, 9, 8, 7, 6, 2, 1, 10, 3, 4</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu - Bảng 2.",
    "o": "H17, H18",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Ô thứ nhất: Đếm số ô thỏa điều kiện: dùng hàm <b>COUNTIF</b>(vùng cần đếm, điều kiện). Vùng cần đếm là <code>G4:G13</code>.",
     "Ô thứ hai: Cộng có điều kiện: dùng hàm <b>SUMIF</b>(vùng xét điều kiện, điều kiện, vùng cần cộng). Xét điều kiện ở cột Loại hàng, cộng ở cột Số lượng <code>D4:D13</code>."
    ],
    "k": "=COUNTIF(…, \"Nông sản\")\n=SUMIF(…, \"Nông sản\", …)",
    "kq": "H17 = <b>3</b> · H18 = <b>256</b>"
   },
   {
    "t": "Trích ra danh sách các mặt hàng Thực phẩm và số lượng &gt;= 100.",
    "o": "từ ô A37",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>K3:L4</code>, như mẫu dưới đây.",
     "Hai điều kiện phải thỏa <b>cùng lúc</b> nên ghi trên <b>cùng một dòng</b>. Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A3:I13</code> · <i>Criteria range</i>: <code>K3:L4</code> · <i>Copy to</i>: <code>A37</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "Loại hàng",
      "Số Lượng"
     ],
     [
      "Thực phẩm",
      "&gt;=100"
     ]
    ],
    "b0": "K3:L4",
    "kq": "trích được <b>2</b> dòng, có STT: <b>1, 10</b>"
   }
  ]
 },
 {
  "n": 3,
  "ten": "Danh sách sách thư viện (1)",
  "luuy": "",
  "tasks": [
   {
    "t": "Nhà XB: Dựa vào kí tự cuối của mã sách và tra bảng 1 để điền vào.",
    "o": "C3:C14",
    "g": [
     "Lấy kí tự cuối của mã sách bằng <b>RIGHT</b>(<code>B3</code>, 1).",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A17:B21</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Cột mã trong Bảng 1 là <b>số</b>, còn RIGHT trả về <b>chữ</b>. Bọc thêm hàm <b>VALUE</b>( ) để đổi sang số, nếu quên sẽ báo #N/A.",
     "Nhập công thức cho ô <code>C3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>C14</code>."
    ],
    "k": "=VLOOKUP(VALUE(RIGHT(…,1)), …, 2, 0)",
    "kq": "C3 = <b>Khoa học Kỹ thuật</b> · C4 = <b>Giáo Dục</b> · C7 = <b>Văn Học</b>"
   },
   {
    "t": "Năm XB: là 4 kí tự 3, 4, 5 và 6 của mã sách để ghi ra và chuyển sang kiểu số.",
    "o": "D3:D14",
    "g": [
     "Dùng hàm <b>MID</b>(chuỗi, vị trí bắt đầu, số kí tự). Năm bắt đầu từ kí tự thứ 3 và dài 4 kí tự.",
     "MID trả về chữ. Bọc thêm <b>VALUE</b>( ) để thành số, nhờ vậy các yêu cầu sau mới so sánh và sắp xếp năm đúng.",
     "Nhập công thức cho ô <code>D3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>D14</code>."
    ],
    "k": "=VALUE(MID(…, …, …))",
    "kq": "D3 = <b>2007</b> · D4 = <b>1999</b> · D5 = <b>1998</b>"
   },
   {
    "t": "Đề nghị: nếu năm XB từ 2005 trở về sau và số lượng nhỏ hơn 10 thì đề nghị ghi \"mua thêm\", còn lại bỏ trống.",
    "o": "G3:G14",
    "g": [
     "Hai điều kiện phải đúng <b>cùng lúc</b> nên gộp bằng hàm <b>AND</b>(điều kiện 1, điều kiện 2), đặt trong <b>IF</b>.",
     "Bỏ trống thì ghi hai dấu nháy kép liền nhau: \"\".",
     "Nhập công thức cho ô <code>G3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>G14</code>."
    ],
    "k": "=IF(AND(D3 >= …, F3 < …), \"…\", \"\")",
    "kq": "G3 = <b>(trống)</b> · G7 = <b>mua thêm</b>"
   },
   {
    "t": "Sắp xếp theo nhà XB, nếu trùng thì sắp theo số lượng giảm dần.",
    "o": "A2:G14",
    "g": [
     "Chọn vùng <code>A2:G14</code>: gồm dòng tiêu đề cột và toàn bộ dữ liệu, <b>không</b> chọn các bảng phụ bên dưới.",
     "Vào <b>Data → Sort</b>, tích <b>My data has headers</b>.",
     "Dòng <i>Sort by</i>: chọn <b>Nhà XB</b>, Order: <b>A to Z</b>.",
     "Bấm <b>Add Level</b>. Dòng <i>Then by</i>: chọn <b>SỐ LƯỢNG</b>, Order: <b>Largest to Smallest</b>. Bấm OK."
    ],
    "kq": "Cột STT từ trên xuống: <b>3, 4, 2, 1, 7, 6, 12, 8, 10, 9, 5, 11</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "F18",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Cộng có điều kiện: dùng hàm <b>SUMIF</b>(vùng xét điều kiện, điều kiện, vùng cần cộng). Xét điều kiện ở cột Năm XB <code>D3:D14</code>, cộng ở cột Số lượng <code>F3:F14</code>.",
     "Điều kiện là năm ghi sẵn ở ô <code>E18</code>.",
     "Nếu ra 0: cột Năm XB đang là chữ, kiểm tra lại hàm VALUE ở yêu cầu 2."
    ],
    "k": "=SUMIF(…, E18, …)",
    "kq": "F18 = <b>83</b>"
   },
   {
    "t": "Trích ra danh sách các sách thuộc nhà XB Giáo dục hoặc Văn học.",
    "o": "từ ô A35",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>I2:I4</code>, như mẫu dưới đây.",
     "Chỉ cần thỏa <b>một trong hai</b> (hay/hoặc) nên ghi trên <b>hai dòng khác nhau</b>. Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A2:G14</code> · <i>Criteria range</i>: <code>I2:I4</code> · <i>Copy to</i>: <code>A35</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "Nhà XB"
     ],
     [
      "Giáo Dục"
     ],
     [
      "Văn Học"
     ]
    ],
    "b0": "I2:I4",
    "kq": "trích được <b>5</b> dòng, có STT: <b>3, 4, 2, 5, 11</b>"
   }
  ]
 },
 {
  "n": 4,
  "ten": "Bảng điểm thực tập (1)",
  "luuy": "",
  "tasks": [
   {
    "t": "Ngành học: dựa vào kí tự thứ 3 của mã số SV theo bảng 1.",
    "o": "E3:E9",
    "g": [
     "Lấy kí tự thứ 3 của mã số SV bằng <b>MID</b>(<code>D3</code>, 3, 1).",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A14:B18</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>E3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>E9</code>."
    ],
    "k": "=VLOOKUP(MID(…, 3, 1), …, 2, 0)",
    "kq": "E3 = <b>anh văn</b> · E4 = <b>vật lý</b> · E5 = <b>hoá</b>"
   },
   {
    "t": "Điểm CC: theo số buổi có mặt: 5 buổi: 1đ; 3,4 buổi: 0.5đ, còn lại: 0đ.",
    "o": "G3:G9",
    "g": [
     "Có 3 mức điểm nên lồng 2 hàm <b>IF</b>: xét 5 buổi trước, rồi xét 3 hoặc 4 buổi, còn lại là 0.",
     "3 <b>hoặc</b> 4 buổi thì dùng hàm <b>OR</b>.",
     "Điểm là số nên không đặt trong dấu nháy kép.",
     "Nhập công thức cho ô <code>G3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>G9</code>."
    ],
    "k": "=IF(F3=5, …, IF(OR(F3=…, F3=…), …, …))",
    "kq": "G3 = <b>1</b> · G5 = <b>0.5</b> · G8 = <b>0</b>"
   },
   {
    "t": "Điểm TC = Điểm thi + Điểm CC",
    "o": "I3:I9",
    "g": [
     "Chỉ cần cộng hai ô: Điểm CC và Điểm thi trên cùng dòng.",
     "Nhập công thức cho ô <code>I3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>I9</code>."
    ],
    "k": "=G3 + …",
    "kq": "I3 = <b>8</b> · I4 = <b>6</b> · I5 = <b>5.5</b>"
   },
   {
    "t": "Kết quả: nếu điểm TC lớn hơn hay bằng 5 ghi ĐẬU, ngược lại ghi RỚT.",
    "o": "J3:J9",
    "g": [
     "Có 2 trường hợp nên dùng một hàm <b>IF</b>(điều kiện, giá trị khi đúng, giá trị khi sai).",
     "Điều kiện so sánh ô <code>I3</code> với 5. Chữ kết quả phải đặt trong dấu nháy kép.",
     "Nhập công thức cho ô <code>J3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>J9</code>."
    ],
    "k": "=IF(I3 >= …, \"…\", \"…\")",
    "kq": "J3 = <b>ĐẬU</b> · J7 = <b>RỚT</b>"
   },
   {
    "t": "Sắp xếp theo điểm TC, nếu trùng thì sắp theo mã số SV giảm dần.",
    "o": "A2:J9",
    "g": [
     "Chọn vùng <code>A2:J9</code>: gồm dòng tiêu đề cột và toàn bộ dữ liệu, <b>không</b> chọn các bảng phụ bên dưới.",
     "Vào <b>Data → Sort</b>, tích <b>My data has headers</b>.",
     "Dòng <i>Sort by</i>: chọn <b>ĐIỂM TC</b>, Order: <b>Smallest to Largest</b>.",
     "Bấm <b>Add Level</b>. Dòng <i>Then by</i>: chọn <b>MÃ SỐ SV</b>, Order: <b>Z to A</b>. Bấm OK."
    ],
    "kq": "Cột STT từ trên xuống: <b>6, 5, 7, 3, 2, 4, 1</b>"
   },
   {
    "t": "Trích danh sách sinh viên ngành Anh văn hay Toán - Tin có kết quả đậu.",
    "o": "từ ô A31",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>L2:M4</code>, như mẫu dưới đây.",
     "Hai ngành là <b>hoặc</b> nên ghi 2 dòng; mỗi dòng đều phải kèm điều kiện ĐẬU (<b>và</b>). Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Giá trị điều kiện nên <b>sao chép từ Bảng 1</b>, đừng tự gõ: trong bảng có chỗ dư khoảng trắng hoặc đặt dấu khác cách em gõ.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A2:J9</code> · <i>Criteria range</i>: <code>L2:M4</code> · <i>Copy to</i>: <code>A31</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "NGÀNH HỌC",
      "KẾT QUẢ"
     ],
     [
      "anh văn",
      "ĐẬU"
     ],
     [
      "toán  - tin",
      "ĐẬU"
     ]
    ],
    "b0": "L2:M4",
    "kq": "trích được <b>1</b> dòng, có STT: <b>1</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "E15, E16",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Đếm số ô thỏa điều kiện: dùng hàm <b>COUNTIF</b>(vùng cần đếm, điều kiện). Vùng cần đếm là <code>J3:J9</code>.",
     "Hai ô chỉ khác nhau ở điều kiện: một ô đếm \"ĐẬU\", một ô đếm \"RỚT\"."
    ],
    "k": "=COUNTIF(…, \"ĐẬU\")",
    "kq": "E15 = <b>5</b> · E16 = <b>2</b>"
   }
  ]
 },
 {
  "n": 5,
  "ten": "Kết quả thi tin học có điểm KK",
  "luuy": "",
  "tasks": [
   {
    "t": "Đối tượng: Dựa vào ký tự cuối của SBD và tra trong bảng 1.",
    "o": "E4:E14",
    "g": [
     "Lấy kí tự cuối của SBD bằng <b>RIGHT</b>(<code>B4</code>, 1).",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A17:B21</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>E4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>E14</code>."
    ],
    "k": "=VLOOKUP(RIGHT(…, 1), …, 2, 0)",
    "kq": "E4 = <b>Học sinh</b> · E5 = <b>Sinh viên</b> · E6 = <b>Công nhân</b>"
   },
   {
    "t": "Điểm KK: Nếu là công nhân hay viên chức thì được 0.5",
    "o": "I4:I14",
    "g": [
     "Công nhân <b>hay</b> viên chức: gộp 2 điều kiện bằng hàm <b>OR</b>, đặt trong <b>IF</b>.",
     "So sánh ô <code>E4</code> (Đối tượng) với từng chữ, nhớ đặt chữ trong dấu nháy kép.",
     "Các đối tượng khác được 0 điểm.",
     "Nhập công thức cho ô <code>I4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>I14</code>."
    ],
    "k": "=IF(OR(E4=\"…\", E4=\"…\"), …, 0)",
    "kq": "I4 = <b>0.0</b> · I6 = <b>0.5</b>"
   },
   {
    "t": "Điểm tổng: là tổng 3 môn thi với điểm KK",
    "o": "J4:J14",
    "g": [
     "Ba cột điểm và cột Điểm KK nằm liền nhau, dùng <b>SUM</b> cho cả vùng <code>F4:I4</code>.",
     "Nhập công thức cho ô <code>J4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>J14</code>."
    ],
    "k": "=SUM(…:…)",
    "kq": "J4 = <b>27.0</b> · J5 = <b>24.0</b> · J6 = <b>26.5</b>"
   },
   {
    "t": "Kết quả: Nếu Điểm tổng&gt;=15 thì Đậu, ngược lại Rớt.",
    "o": "K4:K14",
    "g": [
     "Có 2 trường hợp nên dùng một hàm <b>IF</b>(điều kiện, giá trị khi đúng, giá trị khi sai).",
     "Điều kiện so sánh ô <code>J4</code> với 15. Chữ kết quả phải đặt trong dấu nháy kép.",
     "Nhập công thức cho ô <code>K4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>K14</code>."
    ],
    "k": "=IF(J4 >= …, \"…\", \"…\")",
    "kq": "K4 = <b>Đậu</b> · K8 = <b>Rớt</b>"
   },
   {
    "t": "Trích danh sách thí sinh đậu sinh trước 1995.",
    "o": "từ ô A34",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>M3:N4</code>, như mẫu dưới đây.",
     "Hai điều kiện phải thỏa <b>cùng lúc</b> (sinh trước 1995 <b>và</b> đậu) nên ghi trên <b>cùng một dòng</b>. Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A3:K14</code> · <i>Criteria range</i>: <code>M3:N4</code> · <i>Copy to</i>: <code>A34</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "NĂM SINH",
      "Kết quả"
     ],
     [
      "&lt;1995",
      "Đậu"
     ]
    ],
    "b0": "M3:N4",
    "kq": "trích được <b>7</b> dòng, có STT: <b>2, 3, 4, 7, 8, 9, 11</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "E17",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Đếm số ô thỏa điều kiện: dùng hàm <b>COUNTIF</b>(vùng cần đếm, điều kiện). Vùng cần đếm là <code>J4:J14</code>.",
     "Điều kiện có phép so sánh thì đặt cả phép so sánh và số trong dấu nháy kép."
    ],
    "k": "=COUNTIF(…, \">=…\")",
    "kq": "E17 = <b>6</b>"
   }
  ]
 },
 {
  "n": 6,
  "ten": "Kết quả tuyển sinh 2007 (1)",
  "luuy": "",
  "tasks": [
   {
    "t": "Khu vực: Dựa vào kí tự thứ 5 và 6 của SBD cho biết khu vực.",
    "o": "D3:D13",
    "g": [
     "Dùng hàm <b>MID</b>(chuỗi, vị trí bắt đầu, số kí tự) để lấy 2 kí tự từ vị trí thứ 5 của SBD.",
     "Giữ nguyên kết quả dạng chữ (01, 02, 03), <b>không</b> dùng VALUE, vì mã khu vực trong Bảng 2 cũng là chữ.",
     "Nhập công thức cho ô <code>D3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>D13</code>."
    ],
    "k": "=MID(…, 5, …)",
    "kq": "D3 = <b>01</b> · D4 = <b>02</b> · D5 = <b>03</b>"
   },
   {
    "t": "Ngành thi: Dựa vào kí tự cuối của SBD và tra trong bảng 1.",
    "o": "E3:E13",
    "g": [
     "Lấy kí tự cuối của SBD bằng <b>RIGHT</b>(<code>C3</code>, 1).",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A19:B21</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>E3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>E13</code>."
    ],
    "k": "=VLOOKUP(RIGHT(…, 1), …, 2, 0)",
    "kq": "E3 = <b>Vật lý</b> · E4 = <b>hoá học</b> · E5 = <b>Toán</b>"
   },
   {
    "t": "Tổng điểm: Điểm thi 3 môn + Điểm khu vực tra trong bảng 2.",
    "o": "I3:I13",
    "g": [
     "Công thức gồm 2 phần cộng lại: tổng 3 môn bằng <b>SUM</b>, và điểm ưu tiên lấy bằng <b>VLOOKUP</b>.",
     "Với VLOOKUP: dò ô <code>D3</code> (khu vực vừa làm ở yêu cầu 1) trong Bảng 2 <code>D19:E21</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>I3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>I13</code>."
    ],
    "k": "=SUM(…) + VLOOKUP(D3, …, 2, 0)",
    "kq": "I3 = <b>20.5</b> · I4 = <b>21</b> · I5 = <b>19.5</b>"
   },
   {
    "t": "Kết quả: Nếu Tổng điểm &gt;= 20 thì ghi ĐẬU, ngược lại RỚT.",
    "o": "J3:J13",
    "g": [
     "Có 2 trường hợp nên dùng một hàm <b>IF</b>(điều kiện, giá trị khi đúng, giá trị khi sai).",
     "Điều kiện so sánh ô <code>I3</code> với 20. Chữ kết quả phải đặt trong dấu nháy kép.",
     "Nhập công thức cho ô <code>J3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>J13</code>."
    ],
    "k": "=IF(I3 >= …, \"…\", \"…\")",
    "kq": "J3 = <b>ĐẬU</b> · J5 = <b>RỚT</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "H18",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Đếm số ô thỏa điều kiện: dùng hàm <b>COUNTIF</b>(vùng cần đếm, điều kiện). Vùng cần đếm là <code>D3:D13</code>.",
     "Điều kiện là mã khu vực \"01\", đặt trong dấu nháy kép."
    ],
    "k": "=COUNTIF(…, \"…\")",
    "kq": "H18 = <b>3</b>"
   },
   {
    "t": "Sắp xếp theo khu vực, trùng khu vực thì sắp theo tổng điểm giảm dần",
    "o": "A2:J13",
    "g": [
     "Chọn vùng <code>A2:J13</code>: gồm dòng tiêu đề cột và toàn bộ dữ liệu, <b>không</b> chọn các bảng phụ bên dưới.",
     "Vào <b>Data → Sort</b>, tích <b>My data has headers</b>.",
     "Dòng <i>Sort by</i>: chọn <b>Khu vực</b>, Order: <b>A to Z</b>.",
     "Bấm <b>Add Level</b>. Dòng <i>Then by</i>: chọn <b>Tổng điểm</b>, Order: <b>Largest to Smallest</b>. Bấm OK.",
     "Nếu Excel hỏi <i>Sort Warning</i> về số lưu dạng chữ, giữ lựa chọn mặc định rồi OK."
    ],
    "kq": "Cột STT từ trên xuống: <b>1, 4, 11, 5, 9, 2, 7, 10, 6, 3, 8</b>"
   },
   {
    "t": "Trích danh sách sinh viên ngành Toán có kết quả đậu.",
    "o": "từ ô A35",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>L2:M3</code>, như mẫu dưới đây.",
     "Hai điều kiện phải thỏa <b>cùng lúc</b> nên ghi trên <b>cùng một dòng</b>. Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A2:J13</code> · <i>Criteria range</i>: <code>L2:M3</code> · <i>Copy to</i>: <code>A35</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "Ngành thi",
      "Kết quả"
     ],
     [
      "Toán",
      "ĐẬU"
     ]
    ],
    "b0": "L2:M3",
    "kq": "trích được <b>3</b> dòng, có STT: <b>5, 9, 7</b>"
   }
  ]
 },
 {
  "n": 7,
  "ten": "Bảng điểm thực tập Vật lý",
  "luuy": "",
  "tasks": [
   {
    "t": "Ngành học: dựa vào kí tự thứ 3 của mã số SV theo bảng 1.",
    "o": "E3:E9",
    "g": [
     "Lấy kí tự thứ 3 của mã số SV bằng <b>MID</b>(<code>D3</code>, 3, 1).",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A14:B18</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>E3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>E9</code>."
    ],
    "k": "=VLOOKUP(MID(…, 3, 1), …, 2, 0)",
    "kq": "E3 = <b>anh văn</b> · E4 = <b>vật lý</b> · E5 = <b>hoá</b>"
   },
   {
    "t": "Điểm CC: theo số buổi có mặt: 3 buổi: 1đ; 2 buổi: 0.5đ, còn lại: 0đ.",
    "o": "G3:G9",
    "g": [
     "Có 3 mức điểm nên lồng 2 hàm <b>IF</b>.",
     "Trong bảng có sinh viên đi 4, 5 buổi. Hiểu đề là <b>từ 3 buổi trở lên</b> được 1 điểm, nên dùng >= thay vì dấu =.",
     "Điểm là số nên không đặt trong dấu nháy kép.",
     "Nhập công thức cho ô <code>G3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>G9</code>."
    ],
    "k": "=IF(F3 >= 3, …, IF(F3 = …, …, …))",
    "kq": "G3 = <b>1</b> · G8 = <b>0.5</b> · G9 = <b>0</b>"
   },
   {
    "t": "Điểm TC = Điểm thi + Điểm CC",
    "o": "I3:I9",
    "g": [
     "Chỉ cần cộng hai ô: Điểm CC và Điểm thi trên cùng dòng.",
     "Nhập công thức cho ô <code>I3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>I9</code>."
    ],
    "k": "=G3 + …",
    "kq": "I3 = <b>8</b> · I4 = <b>6</b> · I7 = <b>5</b>"
   },
   {
    "t": "Kết quả: nếu điểm TC lớn hơn hay bằng 5 ghi ĐẬU, ngược lại ghi RỚT.",
    "o": "J3:J9",
    "g": [
     "Có 2 trường hợp nên dùng một hàm <b>IF</b>(điều kiện, giá trị khi đúng, giá trị khi sai).",
     "Điều kiện so sánh ô <code>I3</code> với 5. Chữ kết quả phải đặt trong dấu nháy kép.",
     "Nhập công thức cho ô <code>J3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>J9</code>."
    ],
    "k": "=IF(I3 >= …, \"…\", \"…\")",
    "kq": "J3 = <b>ĐẬU</b> · J8 = <b>RỚT</b>"
   },
   {
    "t": "Sắp xếp theo điểm TC, nếu trùng thì sắp theo mã số SV giảm dần.",
    "o": "A2:J9",
    "g": [
     "Chọn vùng <code>A2:J9</code>: gồm dòng tiêu đề cột và toàn bộ dữ liệu, <b>không</b> chọn các bảng phụ bên dưới.",
     "Vào <b>Data → Sort</b>, tích <b>My data has headers</b>.",
     "Dòng <i>Sort by</i>: chọn <b>ĐIỂM TC</b>, Order: <b>Smallest to Largest</b>.",
     "Bấm <b>Add Level</b>. Dòng <i>Then by</i>: chọn <b>MÃ SỐ SV</b>, Order: <b>Z to A</b>. Bấm OK."
    ],
    "kq": "Cột STT từ trên xuống: <b>6, 7, 5, 2, 3, 4, 1</b>"
   },
   {
    "t": "Trích danh sách sinh viên ngành Vật lý hay Hóa có kết quả đậu.",
    "o": "từ ô A30",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>L2:M4</code>, như mẫu dưới đây.",
     "Hai ngành là <b>hoặc</b> nên ghi 2 dòng; mỗi dòng đều phải kèm điều kiện ĐẬU (<b>và</b>). Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Giá trị điều kiện nên <b>sao chép từ Bảng 1</b>, đừng tự gõ: trong bảng có chỗ dư khoảng trắng hoặc đặt dấu khác cách em gõ.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A2:J9</code> · <i>Criteria range</i>: <code>L2:M4</code> · <i>Copy to</i>: <code>A30</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "NGÀNH HỌC",
      "KẾT QUẢ"
     ],
     [
      "vật lý",
      "ĐẬU"
     ],
     [
      "hoá",
      "ĐẬU"
     ]
    ],
    "b0": "L2:M4",
    "kq": "trích được <b>2</b> dòng, có STT: <b>2, 3</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "E15, E16",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Đếm số ô thỏa điều kiện: dùng hàm <b>COUNTIF</b>(vùng cần đếm, điều kiện). Vùng cần đếm là <code>J3:J9</code>.",
     "Hai ô chỉ khác nhau ở điều kiện: một ô đếm \"ĐẬU\", một ô đếm \"RỚT\"."
    ],
    "k": "=COUNTIF(…, \"ĐẬU\")",
    "kq": "E15 = <b>6</b> · E16 = <b>1</b>"
   }
  ]
 },
 {
  "n": 8,
  "ten": "Danh sách sách thư viện (2)",
  "luuy": "",
  "tasks": [
   {
    "t": "NXB: dựa vào kí tự cuối của mã sách và tra bảng 1 để điền vào.",
    "o": "C3:C14",
    "g": [
     "Lấy kí tự cuối của mã sách bằng <b>RIGHT</b>(<code>B3</code>, 1).",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A18:B22</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Cột mã trong Bảng 1 là <b>số</b>, còn RIGHT trả về <b>chữ</b>. Bọc thêm hàm <b>VALUE</b>( ) để đổi sang số, nếu quên sẽ báo #N/A.",
     "Nhập công thức cho ô <code>C3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>C14</code>."
    ],
    "k": "=VLOOKUP(VALUE(RIGHT(…,1)), …, 2, 0)",
    "kq": "C3 = <b>Giáo Dục</b> · C6 = <b>Kỹ Thuật</b> · C9 = <b>Văn Hoá</b>"
   },
   {
    "t": "Năm XB: là 4 kí tự 3, 4, 5 và 6 của mã sách.",
    "o": "D3:D14",
    "g": [
     "Dùng hàm <b>MID</b>(chuỗi, vị trí bắt đầu, số kí tự). Năm bắt đầu từ kí tự thứ 3 và dài 4 kí tự.",
     "MID trả về chữ. Bọc thêm <b>VALUE</b>( ) để thành số, nhờ vậy các yêu cầu sau mới so sánh và sắp xếp năm đúng.",
     "Nhập công thức cho ô <code>D3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>D14</code>."
    ],
    "k": "=VALUE(MID(…, …, …))",
    "kq": "D3 = <b>1999</b> · D4 = <b>1998</b> · D5 = <b>2002</b>"
   },
   {
    "t": "Thể loại: nếu là nhà xuất bản Giáo dục hay Khoa học Kỹ thuật thì ghi \"Học tập\", còn lại \"Khác\".",
    "o": "G3:G14",
    "g": [
     "Nhà xuất bản này <b>hay</b> nhà xuất bản kia: gộp 2 điều kiện bằng hàm <b>OR</b>, đặt trong <b>IF</b>.",
     "So sánh ô <code>C3</code> với tên nhà xuất bản, ghi đúng như trong Bảng 1.",
     "Nhập công thức cho ô <code>G3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>G14</code>."
    ],
    "k": "=IF(OR(C3=\"…\", C3=\"…\"), \"…\", \"…\")",
    "kq": "G3 = <b>Học tập</b> · G6 = <b>Khác</b>"
   },
   {
    "t": "Sắp xếp theo nhà XB, nếu trùng thì sắp theo năm XB giảm dần.",
    "o": "A2:G14",
    "g": [
     "Chọn vùng <code>A2:G14</code>: gồm dòng tiêu đề cột và toàn bộ dữ liệu, <b>không</b> chọn các bảng phụ bên dưới.",
     "Vào <b>Data → Sort</b>, tích <b>My data has headers</b>.",
     "Dòng <i>Sort by</i>: chọn <b>NXB</b>, Order: <b>A to Z</b>.",
     "Bấm <b>Add Level</b>. Dòng <i>Then by</i>: chọn <b>Năm XB</b>, Order: <b>Largest to Smallest</b>. Bấm OK."
    ],
    "kq": "Cột STT từ trên xuống: <b>3, 1, 2, 8, 9, 10, 5, 6, 4, 7, 11, 12</b>"
   },
   {
    "t": "Trích ra danh sách các sách của nhà xuất bản Giáo dục hay Khoa học Kỹ thuật.",
    "o": "từ ô A34",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>I2:I4</code>, như mẫu dưới đây.",
     "Chỉ cần thỏa <b>một trong hai</b> (hay/hoặc) nên ghi trên <b>hai dòng khác nhau</b>. Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A2:G14</code> · <i>Criteria range</i>: <code>I2:I4</code> · <i>Copy to</i>: <code>A34</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "NXB"
     ],
     [
      "Giáo Dục"
     ],
     [
      "Khoa học Kỹ thuật"
     ]
    ],
    "b0": "I2:I4",
    "kq": "trích được <b>6</b> dòng, có STT: <b>3, 1, 2, 8, 9, 10</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "F19, F20",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Cộng có điều kiện: dùng hàm <b>SUMIF</b>(vùng xét điều kiện, điều kiện, vùng cần cộng). Xét điều kiện ở cột NXB <code>C3:C14</code>, cộng ở cột Số lượng <code>F3:F14</code>.",
     "Cố định 2 vùng bằng <kbd>F4</kbd> để kéo công thức xuống dòng dưới."
    ],
    "k": "=SUMIF(…, E19, …)",
    "kq": "F19 = <b>14</b> · F20 = <b>147</b>"
   }
  ]
 },
 {
  "n": 9,
  "ten": "Bảng kê hàng nhập 06/2008 (1)",
  "luuy": "",
  "tasks": [
   {
    "t": "Xuất xứ: nếu kí tự cuối của mã hàng là A thì ghi Asean còn lại bỏ trắng.",
    "o": "D4:D13",
    "g": [
     "Lấy kí tự cuối của mã hàng bằng <b>RIGHT</b>(…, 1), rồi so sánh với \"A\" trong hàm <b>IF</b>.",
     "Bỏ trắng thì ghi hai dấu nháy kép liền nhau: \"\".",
     "Nhập công thức cho ô <code>D4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>D13</code>."
    ],
    "k": "=IF(RIGHT(…, 1)=\"…\", \"…\", \"\")",
    "kq": "D4 = <b>Asean</b> · D7 = <b>(trống)</b>"
   },
   {
    "t": "Tên hàng: Dựa vào mã hàng và dò trong bảng 1",
    "o": "E4:E13",
    "g": [
     "Mã hàng ở cột B có 6 kí tự, còn mã trong Bảng 1 chỉ có 5. Lấy 5 kí tự đầu bằng <b>LEFT</b>(<code>B4</code>, 5).",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A18:B24</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>E4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>E13</code>."
    ],
    "k": "=VLOOKUP(LEFT(…, 5), …, 2, 0)",
    "kq": "E4 = <b>Sữa bột</b> · E5 = <b>Thức ăn heo thịt</b> · E6 = <b>Hạt nhựa</b>"
   },
   {
    "t": "Đơn vị tính: Nếu mã hàng bắt đầu bằng TP hay NS thì đơn vị tính ghi \"thùng\" còn lại ghi \"tấn\"",
    "o": "F4:F13",
    "g": [
     "Lấy 2 kí tự đầu của mã hàng bằng <b>LEFT</b>(…, 2).",
     "TP <b>hay</b> NS đều ghi \"thùng\" nên gộp 2 điều kiện bằng hàm <b>OR</b>(điều kiện 1, điều kiện 2), đặt trong <b>IF</b>.",
     "Nhập công thức cho ô <code>F4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>F13</code>."
    ],
    "k": "=IF(OR(LEFT(…,2)=\"TP\", LEFT(…,2)=\"NS\"), \"…\", \"…\")",
    "kq": "F4 = <b>thùng</b> · F6 = <b>tấn</b>"
   },
   {
    "t": "Thành tiền VNĐ: Số lượng * Đơn giá * Tỉ giá USD/VNĐ",
    "o": "I4:I13",
    "g": [
     "Nhân 3 ô: số lượng, đơn giá và tỉ giá.",
     "Tỉ giá chỉ nằm ở một ô <code>C2</code>. Bấm vào ô đó rồi nhấn <kbd>F4</kbd> để thành địa chỉ tuyệt đối trước khi kéo công thức.",
     "Nếu ô hiện ##### thì cột đang hẹp, hãy kéo rộng cột.",
     "Nhập công thức cho ô <code>I4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>I13</code>."
    ],
    "k": "=G4 * … * $C$2",
    "kq": "I4 = <b>4,738,500,000</b> · I5 = <b>7,107,750,000</b> · I6 = <b>871,533,000</b>"
   },
   {
    "t": "Sắp xếp theo xuất xứ, nếu cùng xuất xứ sắp theo ngày nhập hàng.",
    "o": "A3:I13",
    "g": [
     "Chọn vùng <code>A3:I13</code>: gồm dòng tiêu đề cột và toàn bộ dữ liệu, <b>không</b> chọn các bảng phụ bên dưới.",
     "Vào <b>Data → Sort</b>, tích <b>My data has headers</b>.",
     "Dòng <i>Sort by</i>: chọn <b>Xuất xứ</b>, Order: <b>A to Z</b>.",
     "Bấm <b>Add Level</b>. Dòng <i>Then by</i>: chọn <b>Ngày nhập</b>, Order: <b>Oldest to Newest</b>. Bấm OK."
    ],
    "kq": "Cột STT từ trên xuống: <b>4, 6, 9, 10, 1, 2, 3, 5, 7, 8</b>"
   },
   {
    "t": "Trích ra các hóa đơn có xuất xứ Asean và có số lượng lớn hơn hay bằng 100.",
    "o": "từ ô A38",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>K3:L4</code>, như mẫu dưới đây.",
     "Hai điều kiện phải thỏa <b>cùng lúc</b> nên ghi trên <b>cùng một dòng</b>. Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A3:I13</code> · <i>Criteria range</i>: <code>K3:L4</code> · <i>Copy to</i>: <code>A38</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "Xuất xứ",
      "Số lượng"
     ],
     [
      "Asean",
      "&gt;=100"
     ]
    ],
    "b0": "K3:L4",
    "kq": "trích được <b>5</b> dòng, có STT: <b>1, 2, 3, 5, 7</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "F17, F18",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Ô thứ nhất: Đếm số ô thỏa điều kiện: dùng hàm <b>COUNTIF</b>(vùng cần đếm, điều kiện). Vùng cần đếm là <code>D4:D13</code>.",
     "Ô thứ hai: Cộng có điều kiện: dùng hàm <b>SUMIF</b>(vùng xét điều kiện, điều kiện, vùng cần cộng). Xét điều kiện ở cột Xuất xứ, cộng ở cột Thành tiền <code>I4:I13</code>."
    ],
    "k": "=COUNTIF(…, \"Asean\")\n=SUMIF(…, \"Asean\", …)",
    "kq": "F17 = <b>6</b> · F18 = <b>26,811,486,000</b>"
   }
  ]
 },
 {
  "n": 10,
  "ten": "Bảng điểm thực tập (2)",
  "luuy": "",
  "tasks": [
   {
    "t": "Ngành học: dựa vào kí tự đầu của mã số SV theo bảng 1.",
    "o": "E3:E9",
    "g": [
     "Lấy kí tự đầu của mã số SV bằng <b>LEFT</b>(<code>D3</code>, 1).",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A14:B18</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>E3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>E9</code>."
    ],
    "k": "=VLOOKUP(LEFT(…, 1), …, 2, 0)",
    "kq": "E3 = <b>anh văn</b> · E4 = <b>hoá học</b> · E5 = <b>vật lý</b>"
   },
   {
    "t": "Điểm CC: theo số buổi có mặt: 3 buổi: 1đ, 2 buổi: 0.5đ, còn lại: 0đ.",
    "o": "I3:I9",
    "g": [
     "Mỗi buổi có mặt được đánh dấu x. Đếm số ô có dữ liệu trong <code>F3:H3</code> bằng hàm <b>COUNTA</b>.",
     "COUNTA đếm ô có chữ; hàm COUNT chỉ đếm ô có số nên sẽ ra 0.",
     "Có 3 mức điểm nên lồng 2 hàm <b>IF</b>: xét 3 buổi, rồi 2 buổi, còn lại là 0.",
     "Nhập công thức cho ô <code>I3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>I9</code>."
    ],
    "k": "=IF(COUNTA(…)=3, …, IF(COUNTA(…)=2, …, …))",
    "kq": "I3 = <b>1</b> · I4 = <b>0.5</b> · I8 = <b>0</b>"
   },
   {
    "t": "Điểm TC = Điểm thi + Điểm CC",
    "o": "K3:K9",
    "g": [
     "Chỉ cần cộng hai ô: Điểm CC và Điểm thi trên cùng dòng.",
     "Nhập công thức cho ô <code>K3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>K9</code>."
    ],
    "k": "=I3 + …",
    "kq": "K3 = <b>8</b> · K4 = <b>5.5</b> · K7 = <b>5</b>"
   },
   {
    "t": "Kết quả: nếu điểm TC lớn hơn hay bằng 5 ghi ĐẬU, ngược lại ghi RỚT.",
    "o": "L3:L9",
    "g": [
     "Có 2 trường hợp nên dùng một hàm <b>IF</b>(điều kiện, giá trị khi đúng, giá trị khi sai).",
     "Điều kiện so sánh ô <code>K3</code> với 5. Chữ kết quả phải đặt trong dấu nháy kép.",
     "Nhập công thức cho ô <code>L3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>L9</code>."
    ],
    "k": "=IF(K3 >= …, \"…\", \"…\")",
    "kq": "L3 = <b>ĐẬU</b> · L8 = <b>RỚT</b>"
   },
   {
    "t": "Sắp xếp theo điểm TC, nếu trùng thì sắp theo mã số SV giảm dần.",
    "o": "A2:L9",
    "g": [
     "Chọn vùng <code>A2:L9</code>: gồm dòng tiêu đề cột và toàn bộ dữ liệu, <b>không</b> chọn các bảng phụ bên dưới.",
     "Vào <b>Data → Sort</b>, tích <b>My data has headers</b>.",
     "Dòng <i>Sort by</i>: chọn <b>ĐIỂM TC</b>, Order: <b>Smallest to Largest</b>.",
     "Bấm <b>Add Level</b>. Dòng <i>Then by</i>: chọn <b>MÃ SỐ SV</b>, Order: <b>Z to A</b>. Bấm OK."
    ],
    "kq": "Cột STT từ trên xuống: <b>6, 5, 7, 3, 2, 4, 1</b>"
   },
   {
    "t": "Trích danh sách sinh viên ngành Anh văn hay Toán - Tin có kết quả đậu.",
    "o": "từ ô A32",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>N2:O4</code>, như mẫu dưới đây.",
     "Hai ngành là <b>hoặc</b> nên ghi 2 dòng; mỗi dòng đều phải kèm điều kiện ĐẬU (<b>và</b>). Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Giá trị điều kiện nên <b>sao chép từ Bảng 1</b>, đừng tự gõ: trong bảng có chỗ dư khoảng trắng hoặc đặt dấu khác cách em gõ.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A2:L9</code> · <i>Criteria range</i>: <code>N2:O4</code> · <i>Copy to</i>: <code>A32</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "NGÀNH HỌC",
      "KẾT QUẢ"
     ],
     [
      "anh văn",
      "ĐẬU"
     ],
     [
      "toán-tin",
      "ĐẬU"
     ]
    ],
    "b0": "N2:O4",
    "kq": "trích được <b>2</b> dòng, có STT: <b>5, 1</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "E13, E14",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Dùng hàm <b>MAX</b> (lớn nhất) và <b>MIN</b> (nhỏ nhất) trên cột Điểm TC <code>K3:K9</code>."
    ],
    "k": "=MAX(…)\n=MIN(…)",
    "kq": "E13 = <b>8</b> · E14 = <b>3</b>"
   }
  ]
 },
 {
  "n": 11,
  "ten": "Danh sách sách thư viện (3)",
  "luuy": "",
  "tasks": [
   {
    "t": "Nhà xuất bản: dựa vào kí tự cuối của mã sách và tra bảng 1 để điền vào.",
    "o": "C3:C14",
    "g": [
     "Lấy kí tự cuối của mã sách bằng <b>RIGHT</b>(<code>B3</code>, 1).",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A17:B21</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Cột mã trong Bảng 1 là <b>số</b>, còn RIGHT trả về <b>chữ</b>. Bọc thêm hàm <b>VALUE</b>( ) để đổi sang số, nếu quên sẽ báo #N/A.",
     "Nhập công thức cho ô <code>C3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>C14</code>."
    ],
    "k": "=VLOOKUP(VALUE(RIGHT(…,1)), …, 2, 0)",
    "kq": "C3 = <b>Khoa học Kỹ thuật</b> · C4 = <b>Giáo Dục</b> · C7 = <b>Văn Học</b>"
   },
   {
    "t": "Năm XB: là 4 kí tự 3, 4, 5 và 6 của mã sách.",
    "o": "D3:D14",
    "g": [
     "Dùng hàm <b>MID</b>(chuỗi, vị trí bắt đầu, số kí tự). Năm bắt đầu từ kí tự thứ 3 và dài 4 kí tự.",
     "MID trả về chữ. Bọc thêm <b>VALUE</b>( ) để thành số, nhờ vậy các yêu cầu sau mới so sánh và sắp xếp năm đúng.",
     "Nhập công thức cho ô <code>D3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>D14</code>."
    ],
    "k": "=VALUE(MID(…, …, …))",
    "kq": "D3 = <b>2007</b> · D4 = <b>1999</b> · D5 = <b>1998</b>"
   },
   {
    "t": "Đề nghị: nếu năm XB từ 2005 trở về sau thì đề nghị ghi \"mua thêm\", còn lại bỏ trống.",
    "o": "G3:G14",
    "g": [
     "Chỉ có một điều kiện về năm: dùng một hàm <b>IF</b>. \"Từ 2005 trở về sau\" là >= 2005.",
     "Bỏ trống thì ghi hai dấu nháy kép liền nhau: \"\".",
     "Nhập công thức cho ô <code>G3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>G14</code>."
    ],
    "k": "=IF(D3 >= …, \"…\", \"\")",
    "kq": "G3 = <b>mua thêm</b> · G4 = <b>(trống)</b>"
   },
   {
    "t": "Loại sách: dựa vào 2 kí tự đầu của mã sách, nếu là BT thì loại là \"Bài tập\"; là TK là \"Tham khảo\" còn lại ghi \"Loại khác\".",
    "o": "H3:H14",
    "g": [
     "Lấy 2 kí tự đầu của mã sách bằng <b>LEFT</b>(…, 2).",
     "Có 3 trường hợp nên lồng 2 hàm <b>IF</b>: xét BT, rồi TK, còn lại là Loại khác.",
     "Nhập công thức cho ô <code>H3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>H14</code>."
    ],
    "k": "=IF(LEFT(…,2)=\"BT\", \"…\", IF(LEFT(…,2)=\"TK\", \"…\", \"…\"))",
    "kq": "H3 = <b>Loại khác</b> · H4 = <b>Bài tập</b> · H10 = <b>Tham khảo</b>"
   },
   {
    "t": "Sắp xếp theo nhà XB, nếu trùng thì sắp theo năm XB giảm dần.",
    "o": "A2:H14",
    "g": [
     "Chọn vùng <code>A2:H14</code>: gồm dòng tiêu đề cột và toàn bộ dữ liệu, <b>không</b> chọn các bảng phụ bên dưới.",
     "Vào <b>Data → Sort</b>, tích <b>My data has headers</b>.",
     "Dòng <i>Sort by</i>: chọn <b>Nhà Xuất bản</b>, Order: <b>A to Z</b>.",
     "Bấm <b>Add Level</b>. Dòng <i>Then by</i>: chọn <b>Năm XB</b>, Order: <b>Largest to Smallest</b>. Bấm OK."
    ],
    "kq": "Cột STT từ trên xuống: <b>4, 2, 3, 1, 7, 6, 8, 10, 12, 9, 11, 5</b>"
   },
   {
    "t": "Trích ra danh sách các sách loại Bài tập và số lượng &gt;=5.",
    "o": "từ ô A36",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>J2:K3</code>, như mẫu dưới đây.",
     "Hai điều kiện phải thỏa <b>cùng lúc</b> nên ghi trên <b>cùng một dòng</b>. Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A2:H14</code> · <i>Criteria range</i>: <code>J2:K3</code> · <i>Copy to</i>: <code>A36</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "Loại sách",
      "SỐ LƯỢNG"
     ],
     [
      "Bài tập",
      "&gt;=5"
     ]
    ],
    "b0": "J2:K3",
    "kq": "trích được <b>2</b> dòng, có STT: <b>4, 3</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "F18, F19",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Cộng có điều kiện: dùng hàm <b>SUMIF</b>(vùng xét điều kiện, điều kiện, vùng cần cộng). Xét điều kiện ở cột Loại sách <code>H3:H14</code>, cộng ở cột Số lượng <code>F3:F14</code>.",
     "Cố định 2 vùng bằng <kbd>F4</kbd> để kéo công thức xuống dòng dưới."
    ],
    "k": "=SUMIF(…, E18, …)",
    "kq": "F18 = <b>14</b> · F19 = <b>80</b>"
   }
  ]
 },
 {
  "n": 12,
  "ten": "Kết quả tuyển sinh 2007 (2)",
  "luuy": "Lưu ý: Đối tượng chính là Khu vực",
  "tasks": [
   {
    "t": "Khu vực: Dựa vào kí tự thứ 5 và 6 của SBD cho biết khu vực.",
    "o": "D3:D13",
    "g": [
     "Dùng hàm <b>MID</b>(chuỗi, vị trí bắt đầu, số kí tự) để lấy 2 kí tự từ vị trí thứ 5 của SBD.",
     "Giữ nguyên kết quả dạng chữ (01, 02, 03), <b>không</b> dùng VALUE, vì mã khu vực trong Bảng 2 cũng là chữ.",
     "Nhập công thức cho ô <code>D3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>D13</code>."
    ],
    "k": "=MID(…, 5, …)",
    "kq": "D3 = <b>01</b> · D4 = <b>02</b> · D5 = <b>03</b>"
   },
   {
    "t": "Ngành thi: Dựa vào kí tự cuối của SBD và tra trong bảng 1.",
    "o": "E3:E13",
    "g": [
     "Lấy kí tự cuối của SBD bằng <b>RIGHT</b>(<code>C3</code>, 1).",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A18:B20</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>E3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>E13</code>."
    ],
    "k": "=VLOOKUP(RIGHT(…, 1), …, 2, 0)",
    "kq": "E3 = <b>Vật lý</b> · E4 = <b>hoá học</b> · E5 = <b>Toán</b>"
   },
   {
    "t": "Tổng điểm: Điểm thi 3 môn + Điểm ưu tiên tra trong bảng 2.",
    "o": "I3:I13",
    "g": [
     "Công thức gồm 2 phần cộng lại: tổng 3 môn bằng <b>SUM</b>, và điểm ưu tiên lấy bằng <b>VLOOKUP</b>.",
     "Với VLOOKUP: dò ô <code>D3</code> (khu vực vừa làm ở yêu cầu 1) trong Bảng 2 <code>D18:E20</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>I3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>I13</code>."
    ],
    "k": "=SUM(…) + VLOOKUP(D3, …, 2, 0)",
    "kq": "I3 = <b>20.5</b> · I4 = <b>13</b> · I5 = <b>19.5</b>"
   },
   {
    "t": "Kết quả: Nếu Tổng điểm chia 3 làm tròn 1 số lẻ &gt;=5 thì ghi ĐẬU, ngược lại RỚT.",
    "o": "J3:J13",
    "g": [
     "Làm từ trong ra ngoài: lấy tổng điểm chia 3, rồi làm tròn 1 số lẻ bằng <b>ROUND</b>(số, 1).",
     "Đem kết quả đã làm tròn so sánh với 5 trong hàm <b>IF</b>.",
     "Nhập công thức cho ô <code>J3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>J13</code>."
    ],
    "k": "=IF(ROUND(…/3, 1) >= …, \"…\", \"…\")",
    "kq": "J3 = <b>ĐẬU</b> · J4 = <b>RỚT</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "C23, C24",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Đếm số ô thỏa điều kiện: dùng hàm <b>COUNTIF</b>(vùng cần đếm, điều kiện). Vùng cần đếm là <code>J3:J13</code>.",
     "Hai ô chỉ khác nhau ở điều kiện: một ô đếm \"ĐẬU\", một ô đếm \"RỚT\"."
    ],
    "k": "=COUNTIF(…, \"ĐẬU\")",
    "kq": "C23 = <b>10</b> · C24 = <b>1</b>"
   },
   {
    "t": "Sắp xếp theo khu vực, trùng khu vực thì sắp theo tổng điểm giảm dần",
    "o": "A2:J13",
    "g": [
     "Chọn vùng <code>A2:J13</code>: gồm dòng tiêu đề cột và toàn bộ dữ liệu, <b>không</b> chọn các bảng phụ bên dưới.",
     "Vào <b>Data → Sort</b>, tích <b>My data has headers</b>.",
     "Dòng <i>Sort by</i>: chọn <b>Khu vực</b>, Order: <b>A to Z</b>.",
     "Bấm <b>Add Level</b>. Dòng <i>Then by</i>: chọn <b>Tổng điểm</b>, Order: <b>Largest to Smallest</b>. Bấm OK.",
     "Nếu Excel hỏi <i>Sort Warning</i> về số lưu dạng chữ, giữ lựa chọn mặc định rồi OK."
    ],
    "kq": "Cột STT từ trên xuống: <b>1, 4, 11, 5, 9, 7, 2, 10, 6, 3, 8</b>"
   },
   {
    "t": "Trích danh sách sinh viên ngành Toán có kết quả đậu.",
    "o": "từ ô A37",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>L2:M3</code>, như mẫu dưới đây.",
     "Hai điều kiện phải thỏa <b>cùng lúc</b> nên ghi trên <b>cùng một dòng</b>. Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A2:J13</code> · <i>Criteria range</i>: <code>L2:M3</code> · <i>Copy to</i>: <code>A37</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "Ngành thi",
      "Kết quả"
     ],
     [
      "Toán",
      "ĐẬU"
     ]
    ],
    "b0": "L2:M3",
    "kq": "trích được <b>4</b> dòng, có STT: <b>5, 9, 7, 3</b>"
   }
  ]
 },
 {
  "n": 13,
  "ten": "Bảng kê hàng nhập 06/2008 (2)",
  "luuy": "",
  "tasks": [
   {
    "t": "Loại hàng: Nếu 2 kí tự đầu là TP thì loại hàng \"Thực phẩm\", là NS thì loại hàng là \"Nông sản\" còn VT thì loại hàng là \"Vật tư\".",
    "o": "D4:D13",
    "g": [
     "Dùng hàm <b>LEFT</b>(chuỗi, 2) để lấy 2 kí tự đầu của mã hàng.",
     "Có 3 trường hợp nên lồng 2 hàm <b>IF</b>: xét TP trước, sai thì xét tiếp NS, còn lại là Vật tư.",
     "Chữ trong công thức phải đặt trong dấu nháy kép, ví dụ \"TP\".",
     "Nhập công thức cho ô <code>D4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>D13</code>."
    ],
    "k": "=IF(LEFT(…,2)=\"TP\", \"…\", IF(LEFT(…,2)=\"NS\", \"…\", \"…\"))",
    "kq": "D4 = <b>Thực phẩm</b> · D5 = <b>Nông sản</b> · D6 = <b>Vật tư</b>"
   },
   {
    "t": "Tên hàng: Dựa vào mã hàng và dò trong bảng 1",
    "o": "E4:E13",
    "g": [
     "Giá trị cần dò là cả mã hàng ở ô <code>B4</code>, không phải cắt chuỗi.",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A18:C24</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>E4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>E13</code>."
    ],
    "k": "=VLOOKUP(B4, …, …, 0)",
    "kq": "E4 = <b>Sữa bột</b> · E5 = <b>Thức ăn heo thịt</b> · E6 = <b>Hạt nhựa</b>"
   },
   {
    "t": "Đơn vị tính: Nếu mã hàng bắt đầu bằng TP hay NS thì đơn vị tính ghi \"thùng\" còn lại ghi \"tấn\"",
    "o": "F4:F13",
    "g": [
     "Lấy 2 kí tự đầu của mã hàng bằng <b>LEFT</b>(…, 2).",
     "TP <b>hay</b> NS đều ghi \"thùng\" nên gộp 2 điều kiện bằng hàm <b>OR</b>(điều kiện 1, điều kiện 2), đặt trong <b>IF</b>.",
     "Nhập công thức cho ô <code>F4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>F13</code>."
    ],
    "k": "=IF(OR(LEFT(…,2)=\"TP\", LEFT(…,2)=\"NS\"), \"…\", \"…\")",
    "kq": "F4 = <b>thùng</b> · F6 = <b>tấn</b>"
   },
   {
    "t": "Đơn giá dựa vào mã hàng và tra trong bảng 1",
    "o": "H4:H13",
    "g": [
     "Làm giống yêu cầu Tên hàng, cũng dò mã hàng trong Bảng 1.",
     "Chỉ khác số thứ tự cột lấy ra: đếm xem Đơn giá là cột thứ mấy trong Bảng 1.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>H4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>H13</code>."
    ],
    "k": "=VLOOKUP(B4, $A$18:$C$24, …, 0)",
    "kq": "H4 = <b>450</b> · H5 = <b>260</b> · H6 = <b>220</b>"
   },
   {
    "t": "Thành tiền VNĐ: Số lượng * Đơn giá * Tỉ giá USD/VNĐ",
    "o": "I4:I13",
    "g": [
     "Nhân 3 ô: số lượng, đơn giá và tỉ giá.",
     "Tỉ giá chỉ nằm ở một ô <code>C2</code>. Bấm vào ô đó rồi nhấn <kbd>F4</kbd> để thành địa chỉ tuyệt đối trước khi kéo công thức.",
     "Nếu ô hiện ##### thì cột đang hẹp, hãy kéo rộng cột.",
     "Nhập công thức cho ô <code>I4</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>I13</code>."
    ],
    "k": "=G4 * … * $C$2",
    "kq": "I4 = <b>78,975,000</b> · I5 = <b>684,450,000</b> · I6 = <b>38,610,000</b>"
   },
   {
    "t": "Sắp xếp danh sách theo số lượng từ nhỏ đến lớn, nếu trùng sắp theo mã hàng.",
    "o": "A3:I13",
    "g": [
     "Chọn vùng <code>A3:I13</code>: gồm dòng tiêu đề cột và toàn bộ dữ liệu, <b>không</b> chọn các bảng phụ bên dưới.",
     "Vào <b>Data → Sort</b>, tích <b>My data has headers</b>.",
     "Dòng <i>Sort by</i>: chọn <b>Số lượng</b>, Order: <b>Smallest to Largest</b>.",
     "Bấm <b>Add Level</b>. Dòng <i>Then by</i>: chọn <b>Mã hàng</b>, Order: <b>A to Z</b>. Bấm OK."
    ],
    "kq": "Cột STT từ trên xuống: <b>1, 3, 8, 9, 6, 10, 4, 2, 7, 5</b>"
   },
   {
    "t": "Trích danh sách các mặt hàng là \"Nông sản\" hay \"Thực phẩm\"",
    "o": "từ ô A38",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>K3:K5</code>, như mẫu dưới đây.",
     "Chỉ cần thỏa <b>một trong hai</b> (hay/hoặc) nên ghi trên <b>hai dòng khác nhau</b>. Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A3:I13</code> · <i>Criteria range</i>: <code>K3:K5</code> · <i>Copy to</i>: <code>A38</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "Loại hàng"
     ],
     [
      "Nông sản"
     ],
     [
      "Thực phẩm"
     ]
    ],
    "b0": "K3:K5",
    "kq": "trích được <b>7</b> dòng, có STT: <b>1, 9, 6, 10, 2, 7, 5</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "F17, F18",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Ô thứ nhất: Đếm số ô thỏa điều kiện: dùng hàm <b>COUNTIF</b>(vùng cần đếm, điều kiện). Vùng cần đếm là <code>D4:D13</code>.",
     "Ô thứ hai: Cộng có điều kiện: dùng hàm <b>SUMIF</b>(vùng xét điều kiện, điều kiện, vùng cần cộng). Xét điều kiện ở cột Loại hàng, cộng ở cột Thành tiền <code>I4:I13</code>."
    ],
    "k": "=COUNTIF(…, \"Thực phẩm\")\n=SUMIF(…, \"Thực phẩm\", …)",
    "kq": "F17 = <b>4</b> · F18 = <b>1,461,037,500</b>"
   }
  ]
 },
 {
  "n": 14,
  "ten": "Danh sách sách thư viện (4)",
  "luuy": "",
  "tasks": [
   {
    "t": "NXB: dựa vào kí tự cuối của mã sách và tra bảng 1 để điền vào.",
    "o": "C3:C14",
    "g": [
     "Lấy kí tự cuối của mã sách bằng <b>RIGHT</b>(<code>B3</code>, 1).",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A17:B21</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Cột mã trong Bảng 1 là <b>số</b>, còn RIGHT trả về <b>chữ</b>. Bọc thêm hàm <b>VALUE</b>( ) để đổi sang số, nếu quên sẽ báo #N/A.",
     "Nhập công thức cho ô <code>C3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>C14</code>."
    ],
    "k": "=VLOOKUP(VALUE(RIGHT(…,1)), …, 2, 0)",
    "kq": "C3 = <b>Giáo Dục</b> · C6 = <b>Kỹ Thuật</b> · C9 = <b>Văn Hoá</b>"
   },
   {
    "t": "Năm XB: là 4 kí tự 3, 4, 5 và 6 của mã sách.",
    "o": "D3:D14",
    "g": [
     "Dùng hàm <b>MID</b>(chuỗi, vị trí bắt đầu, số kí tự). Năm bắt đầu từ kí tự thứ 3 và dài 4 kí tự.",
     "MID trả về chữ. Bọc thêm <b>VALUE</b>( ) để thành số, nhờ vậy các yêu cầu sau mới so sánh và sắp xếp năm đúng.",
     "Nhập công thức cho ô <code>D3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>D14</code>."
    ],
    "k": "=VALUE(MID(…, …, …))",
    "kq": "D3 = <b>1999</b> · D4 = <b>1998</b> · D5 = <b>2002</b>"
   },
   {
    "t": "Đề nghị: nếu Năm XB từ 2005 trở về sau và số lượng nhỏ hơn hay bằng 5 thì đề nghị ghi \"mua thêm\", còn lại bỏ trống.",
    "o": "G3:G14",
    "g": [
     "Hai điều kiện phải đúng <b>cùng lúc</b> nên gộp bằng hàm <b>AND</b>, đặt trong <b>IF</b>.",
     "\"Nhỏ hơn hay bằng\" gõ là &lt;=. Bỏ trống thì ghi \"\".",
     "Nhập công thức cho ô <code>G3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>G14</code>."
    ],
    "k": "=IF(AND(D3 >= …, F3 <= …), \"…\", \"\")",
    "kq": "G3 = <b>(trống)</b> · G13 = <b>mua thêm</b>"
   },
   {
    "t": "Sắp xếp theo NXB, nếu trùng thì sắp theo Năm XB giảm dần.",
    "o": "A2:G14",
    "g": [
     "Chọn vùng <code>A2:G14</code>: gồm dòng tiêu đề cột và toàn bộ dữ liệu, <b>không</b> chọn các bảng phụ bên dưới.",
     "Vào <b>Data → Sort</b>, tích <b>My data has headers</b>.",
     "Dòng <i>Sort by</i>: chọn <b>NXB</b>, Order: <b>A to Z</b>.",
     "Bấm <b>Add Level</b>. Dòng <i>Then by</i>: chọn <b>Năm XB</b>, Order: <b>Largest to Smallest</b>. Bấm OK."
    ],
    "kq": "Cột STT từ trên xuống: <b>3, 1, 2, 8, 9, 10, 5, 6, 4, 7, 11, 12</b>"
   },
   {
    "t": "Trích ra danh sách các sách của nhà xuất bản Giáo dục hay Văn học.",
    "o": "từ ô A34",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>I2:I4</code>, như mẫu dưới đây.",
     "Chỉ cần thỏa <b>một trong hai</b> (hay/hoặc) nên ghi trên <b>hai dòng khác nhau</b>. Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A2:G14</code> · <i>Criteria range</i>: <code>I2:I4</code> · <i>Copy to</i>: <code>A34</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "NXB"
     ],
     [
      "Giáo Dục"
     ],
     [
      "Văn Học"
     ]
    ],
    "b0": "I2:I4",
    "kq": "trích được <b>5</b> dòng, có STT: <b>3, 1, 2, 11, 12</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "F18, F19",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Cộng có điều kiện: dùng hàm <b>SUMIF</b>(vùng xét điều kiện, điều kiện, vùng cần cộng). Xét điều kiện ở cột NXB <code>C3:C14</code>, cộng ở cột Số lượng <code>F3:F14</code>.",
     "Cố định 2 vùng bằng <kbd>F4</kbd> để kéo công thức xuống dòng dưới."
    ],
    "k": "=SUMIF(…, E18, …)",
    "kq": "F18 = <b>14</b> · F19 = <b>147</b>"
   }
  ]
 },
 {
  "n": 15,
  "ten": "Kết quả tuyển sinh 2007 (3)",
  "luuy": "",
  "tasks": [
   {
    "t": "Nhóm: Dựa vào kí tự thứ 5 và 6 của SBD cho biết nhóm, nếu là 01 thì nhóm A còn lại nhóm B.",
    "o": "D3:D13",
    "g": [
     "Lấy kí tự thứ 5 và 6 của SBD bằng <b>MID</b>(…, 5, 2).",
     "So sánh với \"01\" trong hàm <b>IF</b>. MID trả về chữ nên \"01\" phải có dấu nháy kép.",
     "Nhập công thức cho ô <code>D3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>D13</code>."
    ],
    "k": "=IF(MID(…, 5, 2)=\"…\", \"…\", \"…\")",
    "kq": "D3 = <b>A</b> · D4 = <b>B</b>"
   },
   {
    "t": "Ngành thi: Dựa vào kí tự cuối của SBD và tra trong bảng 1.",
    "o": "E3:E13",
    "g": [
     "Lấy kí tự cuối của SBD bằng <b>RIGHT</b>(<code>C3</code>, 1).",
     "Dùng hàm <b>VLOOKUP</b>(giá trị cần dò, bảng tra, số thứ tự cột lấy ra, 0). Bảng tra là <code>A18:B20</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>E3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>E13</code>."
    ],
    "k": "=VLOOKUP(RIGHT(…, 1), …, 2, 0)",
    "kq": "E3 = <b>Vật lý</b> · E4 = <b>hoá học</b> · E5 = <b>Toán</b>"
   },
   {
    "t": "Tổng điểm: Điểm thi 3 môn + Điểm ưu tiên nhóm tra trong bảng 2.",
    "o": "I3:I13",
    "g": [
     "Công thức gồm 2 phần cộng lại: tổng 3 môn bằng <b>SUM</b>, và điểm ưu tiên lấy bằng <b>VLOOKUP</b>.",
     "Với VLOOKUP: dò ô <code>D3</code> (nhóm vừa làm ở yêu cầu 1) trong Bảng 2 <code>D18:E19</code>, lấy cột thứ 2.",
     "Chọn vùng bảng tra rồi nhấn <kbd>F4</kbd> để cố định (có dấu $), nếu không khi kéo công thức vùng sẽ bị lệch và báo #N/A.",
     "Nhập công thức cho ô <code>I3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>I13</code>."
    ],
    "k": "=SUM(…) + VLOOKUP(D3, …, 2, 0)",
    "kq": "I3 = <b>20</b> · I4 = <b>21</b> · I5 = <b>19</b>"
   },
   {
    "t": "Kết quả: Nếu Tổng điểm chia 3 làm tròn 1 số lẻ &gt;=5 thì ghi ĐẬU, ngược lại RỚT.",
    "o": "J3:J13",
    "g": [
     "Làm từ trong ra ngoài: lấy tổng điểm chia 3, rồi làm tròn 1 số lẻ bằng <b>ROUND</b>(số, 1).",
     "Đem kết quả đã làm tròn so sánh với 5 trong hàm <b>IF</b>.",
     "Nhập công thức cho ô <code>J3</code>, nhấn Enter, rồi kéo nút điền (góc dưới bên phải ô) xuống đến ô <code>J13</code>."
    ],
    "k": "=IF(ROUND(…/3, 1) >= …, \"…\", \"…\")",
    "kq": "J3 = <b>ĐẬU</b> · J11 = <b>RỚT</b>"
   },
   {
    "t": "Lập bảng Thống kê như mẫu.",
    "o": "C23, C24",
    "g": [
     "Gõ công thức vào ô bên phải dòng chữ của bảng thống kê.",
     "Đếm số ô thỏa điều kiện: dùng hàm <b>COUNTIF</b>(vùng cần đếm, điều kiện). Vùng cần đếm là <code>J3:J13</code>.",
     "Hai ô chỉ khác nhau ở điều kiện: một ô đếm \"ĐẬU\", một ô đếm \"RỚT\"."
    ],
    "k": "=COUNTIF(…, \"ĐẬU\")",
    "kq": "C23 = <b>10</b> · C24 = <b>1</b>"
   },
   {
    "t": "Sắp xếp theo nhóm, trùng nhóm thì sắp theo tổng điểm giảm dần",
    "o": "A2:J13",
    "g": [
     "Chọn vùng <code>A2:J13</code>: gồm dòng tiêu đề cột và toàn bộ dữ liệu, <b>không</b> chọn các bảng phụ bên dưới.",
     "Vào <b>Data → Sort</b>, tích <b>My data has headers</b>.",
     "Dòng <i>Sort by</i>: chọn <b>Nhóm</b>, Order: <b>A to Z</b>.",
     "Bấm <b>Add Level</b>. Dòng <i>Then by</i>: chọn <b>Tổng điểm</b>, Order: <b>Largest to Smallest</b>. Bấm OK."
    ],
    "kq": "Cột STT từ trên xuống: <b>1, 4, 11, 10, 5, 6, 2, 7, 3, 8, 9</b>"
   },
   {
    "t": "Trích danh sách sinh viên ngành Toán có kết quả đậu.",
    "o": "từ ô A37",
    "g": [
     "Dùng <b>Advanced Filter</b>. Trước hết lập vùng điều kiện ở chỗ trống bên phải bảng, tại <code>L2:M3</code>, như mẫu dưới đây.",
     "Hai điều kiện phải thỏa <b>cùng lúc</b> nên ghi trên <b>cùng một dòng</b>. Tên cột phải giống hệt tiêu đề trong bảng, tốt nhất là sao chép.",
     "Bấm vào một ô trong bảng dữ liệu, vào <b>Data → Advanced</b> (nhóm Sort &amp; Filter), chọn <b>Copy to another location</b>.",
     "<i>List range</i>: <code>A2:J13</code> · <i>Criteria range</i>: <code>L2:M3</code> · <i>Copy to</i>: <code>A37</code> (ngay dưới dòng tiêu đề danh sách cần trích)."
    ],
    "b": [
     [
      "Ngành thi",
      "Kết quả"
     ],
     [
      "Toán",
      "ĐẬU"
     ]
    ],
    "b0": "L2:M3",
    "kq": "trích được <b>3</b> dòng, có STT: <b>5, 7, 3</b>"
   }
  ]
 }
];
