/* เดือน 3 — ข้อมูลบทเรียน แบบฝึก คลิป และเช็กลิสต์ */
MD[3] = {
math:{
 title:"เดือน 3 คณิต: เลขยกกำลัง เอกซ์โพเนนเชียล และลอการิทึม",
 intro:"บทนี้ออกสอบทุกปีและต่อยอดไปเรื่องลำดับ อนุกรม และแคลคูลัส สัปดาห์ 1 เลขยกกำลังและราก สัปดาห์ 2 ฟังก์ชันเอกซ์โพเนนเชียล สัปดาห์ 3 ลอการิทึม สัปดาห์ 4 ทำแบบฝึกทั้งหมด",
 lessons:[
 ["3.1","เลขยกกำลังและราก",`<p>เลขยกกำลัง aⁿ คือ a คูณกันเอง n ตัว กฎทั้งหมดใช้ได้เมื่อฐานเหมือนกัน</p>
 <div class="formula"><div>aᵐ · aⁿ = aᵐ⁺ⁿ      aᵐ ÷ aⁿ = aᵐ⁻ⁿ      (aᵐ)ⁿ = aᵐⁿ</div><div>(ab)ⁿ = aⁿbⁿ      a⁰ = 1      a⁻ⁿ = 1/aⁿ</div><div>a^(m/n) = ⁿ√(aᵐ)   เช่น 8^(2/3) = (∛8)² = 4</div></div>
 <ul><li>รากที่สองของจำนวนจริง: √(x²) = |x| ไม่ใช่ x</li>
 <li>ทำส่วนให้ไม่ติดรูท: 1/√2 = √2/2 · 1/(√3 − 1) คูณด้วย (√3 + 1) ทั้งเศษและส่วน ได้ (√3 + 1)/2</li></ul>
 <p class="tip"><b>เทคนิค:</b> เจอฐานต่างกัน เช่น 4, 8, 16 ให้แปลงเป็นฐาน 2 ก่อนทุกครั้ง 9, 27, 81 แปลงเป็นฐาน 3</p>`],
 ["3.2","ฟังก์ชันเอกซ์โพเนนเชียล",`<p>f(x) = aˣ เมื่อ a &gt; 0 และ a ≠ 1</p>
 <ul><li>กราฟผ่านจุด (0, 1) เสมอ · โดเมน ℝ · เรนจ์ (0, ∞) ค่าไม่มีวันเป็น 0 หรือติดลบ</li>
 <li>a &gt; 1 เป็นฟังก์ชันเพิ่ม (กราฟขึ้น) · 0 &lt; a &lt; 1 เป็นฟังก์ชันลด (กราฟลง)</li>
 <li><b>สมการ:</b> ทำให้ฐานเท่ากัน แล้วจับเลขชี้กำลังเท่ากัน aˣ = aʸ → x = y</li>
 <li><b>อสมการ:</b> ถ้า a &gt; 1 เครื่องหมายเหมือนเดิม · ถ้า 0 &lt; a &lt; 1 ต้องกลับเครื่องหมาย</li></ul>
 <p class="tip"><b>กับดัก:</b> (1/2)ˣ &gt; 8 ฐานน้อยกว่า 1 ให้เปลี่ยนเป็น 2⁻ˣ &gt; 2³ ก่อน จะได้ −x &gt; 3 ไม่พลาดเรื่องกลับเครื่องหมาย</p>`],
 ["3.3","ลอการิทึม",`<p>ลอการิทึมคือ “เลขชี้กำลัง” log<sub>a</sub> x = y แปลว่า aʸ = x เช่น log<sub>2</sub> 8 = 3 เพราะ 2³ = 8 (log ที่ไม่เขียนฐานคือฐาน 10)</p>
 <div class="formula"><div>log(MN) = log M + log N      log(M/N) = log M − log N</div><div>log Mᵖ = p log M      log<sub>a</sub> a = 1      log<sub>a</sub> 1 = 0</div><div>log<sub>a</sub> b = log b / log a   (เปลี่ยนฐาน)      a^(log<sub>a</sub> x) = x</div></div>
 <ul><li>ค่าที่ต้องจำ: log 2 ≈ 0.3010 · log 3 ≈ 0.4771 · log 5 = 1 − log 2 ≈ 0.6990</li>
 <li>โดเมน: ค่าใน log ต้องมากกว่า 0 และฐานต้องมากกว่า 0 และไม่เท่ากับ 1</li></ul>
 <p class="tip"><b>สำคัญ:</b> แก้สมการ log เสร็จแล้วต้องแทนคำตอบกลับไปเช็กเสมอ คำตอบที่ทำให้ค่าใน log ไม่เป็นบวกต้องตัดทิ้ง</p>`]
 ],
 pass:10,
 ex:[
 ["จงหาค่า 2³ · 2⁴","2⁷ = 128"],
 ["จงหาค่า 27^(2/3)","(∛27)² = 3² = 9"],
 ["จงหาค่า 4^(−1/2)","1/√4 = 1/2"],
 ["แก้สมการ 2^(x+1) = 32","32 = 2⁵ ได้ x + 1 = 5 ดังนั้น x = 4"],
 ["แก้สมการ 9ˣ = 27","3²ˣ = 3³ ได้ 2x = 3 ดังนั้น x = 3/2"],
 ["แก้อสมการ (1/2)ˣ &gt; 8","2⁻ˣ &gt; 2³ ฐาน 2 &gt; 1 ได้ −x &gt; 3 ดังนั้น x &lt; −3"],
 ["จงหาค่า log<sub>2</sub> 32","5 เพราะ 2⁵ = 32"],
 ["จงหาค่า log<sub>3</sub> (1/9)","−2 เพราะ 3⁻² = 1/9"],
 ["จงหาค่า log 2 + log 5","log (2 × 5) = log 10 = 1"],
 ["ถ้า log 2 = 0.3010 จงหา log 8 และ log 5","log 8 = 3 log 2 = 0.9030 · log 5 = log (10/2) = 1 − 0.3010 = 0.6990"],
 ["แก้สมการ log<sub>2</sub>(x − 1) = 3","x − 1 = 2³ = 8 ได้ x = 9 (เช็ก: 9 − 1 = 8 &gt; 0 ใช้ได้)"],
 ["แก้สมการ log x + log(x − 3) = 1","log x(x − 3) = 1 → x² − 3x = 10 → (x − 5)(x + 2) = 0 · x = −2 ตัดทิ้งเพราะ log ของจำนวนลบไม่ได้ คำตอบ x = 5"],
 ["จงหาค่า log<sub>4</sub> 8","log<sub>2</sub> 8 / log<sub>2</sub> 4 = 3/2"],
 ["จงหาค่า 2^(log<sub>2</sub> 7)","7 (ใช้ a^(log<sub>a</sub> x) = x)"]
 ]
},
python:{
 title:"เดือน 3 Python: list และ string",
 intro:"list ใช้เก็บข้อมูลหลายตัวในตัวแปรเดียว ส่วน string คือข้อความที่ทำงานคล้าย list ของตัวอักษร สองเรื่องนี้ใช้ในเกือบทุกโจทย์บน programming.in.th",
 lessons:[
 ["3.1","list",code(`nums = [5, 3, 8, 1]
print(nums[0])      # 5  (ตำแหน่งเริ่มที่ 0)
print(nums[-1])     # 1  (ตัวสุดท้าย)
print(nums[1:3])    # [3, 8]  slice ไม่รวมตัวท้าย

nums.append(10)     # เพิ่มท้าย
nums.insert(0, 7)   # แทรกที่ตำแหน่ง 0
nums.remove(3)      # ลบค่า 3 ตัวแรกที่เจอ
last = nums.pop()   # ดึงตัวท้ายออก

print(len(nums), sum(nums), max(nums), min(nums))
print(sorted(nums))         # เรียงใหม่ ไม่แก้ของเดิม
print(8 in nums)            # True

for x in nums:
    print(x * 2)

squares = [x * x for x in range(1, 6)]   # [1, 4, 9, 16, 25]`)+
 `<p class="tip"><b>จำง่าย:</b> <code>sorted(a)</code> คืน list ใหม่ แต่ <code>a.sort()</code> แก้ a เลยและคืนค่า None</p>`],
 ["3.2","string",code(`s = "Hello CEDT"
print(s[0], s[-1], s[0:5])   # H T Hello
print(len(s))                # 10
print(s.upper(), s.lower())
print(s.replace("CEDT", "Chula"))
print(s.find("C"))           # 6  (ไม่เจอได้ -1)
print(s.count("l"))          # 2
print("ell" in s)            # True

words = "I love Python".split()    # ['I', 'love', 'Python']
print("-".join(words))             # I-love-Python
print("  hi  ".strip())            # hi
print(s[::-1])                     # กลับข้อความ`)+
 `<p class="tip"><b>สำคัญ:</b> string แก้ไขทีละตัวไม่ได้ <code>s[0] = "h"</code> จะ error ต้องสร้าง string ใหม่แทน</p>`],
 ["3.3","รับข้อมูลหลายตัวในบรรทัดเดียว",`<p>โจทย์แข่งขันมักให้ตัวเลขหลายตัวในบรรทัดเดียว คั่นด้วยช่องว่าง ใช้รูปแบบนี้จนจำได้:</p>`+code(`# input:  3 7 2 9
nums = list(map(int, input().split()))
print(nums)          # [3, 7, 2, 9]

# input บรรทัดแรกเป็นจำนวน n แล้วตามด้วย n บรรทัด
n = int(input())
data = [int(input()) for _ in range(n)]`)+
 `<p class="tip"><b>ลองเลย:</b> เข้า programming.in.th เลือกโจทย์ระดับง่าย ที่ใช้ list เช่น หาค่ามากสุดหรือผลรวม แล้วส่งให้ระบบตรวจ</p>`]
 ],
 pass:6,
 ex:[
 ["รับตัวเลข 5 ตัวในบรรทัดเดียว แสดงผลรวม ค่ามากสุด ค่าน้อยสุด และค่าเฉลี่ย",code(`nums = list(map(int, input().split()))
print(sum(nums), max(nums), min(nums), sum(nums) / len(nums))`)],
 ["รับตัวเลขหลายตัวในบรรทัดเดียว แล้วแสดงเฉพาะเลขคู่เป็น list",code(`nums = list(map(int, input().split()))
evens = [x for x in nums if x % 2 == 0]
print(evens)`)],
 ["กลับลำดับ list โดยไม่ใช้ reverse() และไม่ใช้ [::-1]",code(`nums = list(map(int, input().split()))
rev = []
for i in range(len(nums) - 1, -1, -1):
    rev.append(nums[i])
print(rev)`)],
 ["รับข้อความภาษาอังกฤษ แล้วนับจำนวนสระ a e i o u (ไม่สนตัวพิมพ์เล็ก-ใหญ่)",code(`s = input().lower()
count = 0
for ch in s:
    if ch in "aeiou":
        count += 1
print(count)`)],
 ["ตรวจว่าข้อความเป็น palindrome หรือไม่ (อ่านกลับหลังได้เหมือนเดิม เช่น level)",code(`s = input()
print("ใช่" if s == s[::-1] else "ไม่ใช่")`)],
 ["รับประโยค แสดงจำนวนคำ และคำที่ยาวที่สุด",code(`words = input().split()
longest = ""
for w in words:
    if len(w) > len(longest):
        longest = w
print(len(words), longest)`)],
 ["ลบตัวซ้ำใน list โดยคงลำดับเดิม (ห้ามใช้ set)",code(`nums = list(map(int, input().split()))
result = []
for x in nums:
    if x not in result:
        result.append(x)
print(result)`)],
 ["รับ n แล้วรับคะแนน n คน (บรรทัดละคน) แสดงจำนวนคนที่ได้มากกว่าค่าเฉลี่ย",code(`n = int(input())
scores = [float(input()) for _ in range(n)]
avg = sum(scores) / n
print(len([s for s in scores if s > avg]))`)]
 ],
 exNote:"เขียนต่างจากเฉลยได้ ถ้าลองหลายค่าแล้วผลถูกก็ใช้ได้",
 project:{t:"มินิโปรเจกต์: รายการสิ่งที่ต้องทำ (To-do list)",
  d:"ทำเมนูวนซ้ำ 1) ดูรายการ 2) เพิ่มงาน 3) ลบงานตามลำดับที่ 4) ออก แสดงรายการพร้อมเลขลำดับเริ่มที่ 1 ถ้าลบเลขที่ไม่มีให้แจ้งเตือน ถ้าทำเสร็จแล้วลองเพิ่ม: ทำเครื่องหมายว่างานเสร็จแล้ว",
  a:code(`todo = []
while True:
    print("1) ดูรายการ 2) เพิ่ม 3) ลบ 4) ออก")
    c = input("เลือก: ")
    if c == "1":
        if not todo:
            print("ยังไม่มีงาน")
        for i, t in enumerate(todo, 1):
            print(i, t)
    elif c == "2":
        todo.append(input("งาน: "))
    elif c == "3":
        k = int(input("ลบลำดับที่: "))
        if 1 <= k <= len(todo):
            print("ลบ", todo.pop(k - 1))
        else:
            print("ไม่มีลำดับนี้")
    elif c == "4":
        break
    else:
        print("ไม่มีเมนูนี้")`)}
},
tpat3:{
 title:"เดือน 3 TPAT3: กฎการเคลื่อนที่ของนิวตันและแรงเสียดทาน",
 intro:"กฎของนิวตันคือหัวใจของกลศาสตร์ ข้อสอบ TPAT3 ชอบโจทย์ลิฟต์ วัตถุผูกกัน และพื้นเอียง เดือนนี้ฝึกวาดแผนภาพแรง (free body diagram) ทุกข้อ ใช้ g = 10 m/s²",
 lessons:[
 ["3.1","กฎการเคลื่อนที่ 3 ข้อ",`<ul><li><b>ข้อ 1 (ความเฉื่อย):</b> ถ้าแรงลัพธ์เป็น 0 วัตถุหยุดนิ่งต่อไป หรือเคลื่อนที่ด้วยความเร็วคงที่</li>
 <li><b>ข้อ 2:</b> ΣF = ma แรงลัพธ์ทำให้เกิดความเร่งในทิศเดียวกับแรงลัพธ์</li>
 <li><b>ข้อ 3:</b> แรงกิริยาและปฏิกิริยาขนาดเท่ากัน ทิศตรงข้าม และกระทำต่อ <u>วัตถุคนละก้อน</u> จึงไม่หักล้างกัน</li></ul>
 <div class="formula"><div>น้ำหนัก W = mg</div><div>ลิฟต์เร่งขึ้น: N = m(g + a)      ลิฟต์เร่งลง: N = m(g − a)</div><div>วัตถุผูกหรือดันติดกันบนพื้นลื่น: a = F / (m₁ + m₂)</div></div>
 <p class="tip"><b>ขั้นตอนทุกข้อ:</b> วาดวัตถุ → ใส่แรงทุกแรง (W, N, แรงดึง T, แรงเสียดทาน f, แรงภายนอก) → เลือกแกนตามทิศการเคลื่อนที่ → เขียน ΣF = ma</p>`],
 ["3.2","แรงเสียดทานและพื้นเอียง",`<ul><li><b>แรงเสียดทานสถิต</b> f<sub>s</sub> ≤ μ<sub>s</sub>N ใช้ตอนวัตถุยังไม่ขยับ ค่ามากสุดคือ μ<sub>s</sub>N</li>
 <li><b>แรงเสียดทานจลน์</b> f<sub>k</sub> = μ<sub>k</sub>N ใช้ตอนวัตถุไถลแล้ว ปกติ μ<sub>k</sub> &lt; μ<sub>s</sub></li>
 <li>บนพื้นราบที่ไม่มีแรงอื่นกดหรือดึงขึ้น N = mg</li></ul>
 <div class="formula"><div>พื้นเอียงมุม θ:  N = mg cos θ      แรงตามพื้นเอียง = mg sin θ</div><div>พื้นเอียงลื่น: a = g sin θ      ไถลลงด้วยความเร็วคงที่: μ<sub>k</sub> = tan θ</div></div>
 <p class="tip"><b>กับดัก:</b> ถ้าแรงที่ดึงน้อยกว่า μ<sub>s</sub>N วัตถุไม่ขยับ แรงเสียดทานจะเท่ากับแรงที่ดึงพอดี ไม่ใช่ μ<sub>s</sub>N</p>`]
 ],
 pass:7,
 ex:[
 ["แรงลัพธ์ 20 N กระทำต่อมวล 4 kg ความเร่งเท่าไร","a = F/m = 20/4 = 5 m/s²"],
 ["วัตถุมวล 2 kg มีน้ำหนักกี่นิวตัน (g = 10 m/s²)","W = mg = 2 × 10 = 20 N"],
 ["รถมวล 1000 kg เร่งจาก 0 เป็น 20 m/s ใน 10 s แรงลัพธ์เท่าไร","a = 20/10 = 2 m/s² · F = 1000 × 2 = 2000 N"],
 ["กล่อง 3 kg และ 2 kg วางติดกันบนพื้นลื่น ผลักกล่อง 3 kg ด้วยแรง 10 N ความเร่งเท่าไร และกล่อง 3 kg ดันกล่อง 2 kg ด้วยแรงเท่าไร","a = 10/(3 + 2) = 2 m/s² · แรงที่ดันกล่อง 2 kg = 2 × 2 = 4 N"],
 ["คนมวล 50 kg ยืนบนตาชั่งในลิฟต์ที่เร่งขึ้น 2 m/s² ตาชั่งอ่านค่าได้เท่าไร","N = m(g + a) = 50 × 12 = 600 N"],
 ["ถ้าสายลิฟต์ขาดและลิฟต์ตกอิสระ ตาชั่งในลิฟต์อ่านค่าได้เท่าไร","0 N เพราะ a = g ได้ N = m(g − g) = 0 (สภาพไร้น้ำหนัก)"],
 ["กล่อง 10 kg บนพื้น μ<sub>k</sub> = 0.2 ลากด้วยแรง 50 N แนวราบ ความเร่งเท่าไร","f = 0.2 × 100 = 20 N · a = (50 − 20)/10 = 3 m/s²"],
 ["กล่อง 4 kg บนพื้น μ<sub>s</sub> = 0.5 ต้องใช้แรงแนวราบอย่างน้อยเท่าไรจึงเริ่มเคลื่อนที่","μ<sub>s</sub>N = 0.5 × 40 = 20 N"],
 ["วัตถุไถลลงพื้นเอียงลื่นที่ทำมุม 30° ความเร่งเท่าไร","a = g sin 30° = 10 × 1/2 = 5 m/s²"],
 ["ม้าดึงเกวียน เกวียนก็ดึงม้ากลับด้วยแรงเท่ากันตามกฎข้อ 3 ทำไมยังเคลื่อนที่ไปข้างหน้าได้","แรงคู่นี้กระทำต่อวัตถุคนละตัว จึงไม่หักล้างกัน การเคลื่อนที่ของแต่ละตัวขึ้นกับแรงลัพธ์บนตัวมันเอง ม้าถีบพื้นและได้แรงเสียดทานจากพื้นมากกว่าแรงที่เกวียนดึงกลับ ระบบจึงเร่งไปข้างหน้า"]
 ]
},
tgat:{
 title:"เดือน 3 TGAT: Conditionals การอ่านจับใจความ และการเปรียบเทียบเชิงปริมาณ",
 intro:"ภาษาอังกฤษเดือนนี้เรียนประโยคเงื่อนไขและเริ่มฝึกอ่าน ส่วน TGAT2 ด้านตัวเลขเริ่มโจทย์เปรียบเทียบเชิงปริมาณ ซึ่งวัดการคิดมากกว่าการคำนวณ",
 lessons:[
 ["3.1","Conditionals (If-clause)",`<div class="scroll"><table class="stack"><thead><tr><th>แบบ</th><th>If-clause</th><th>Main clause</th><th>ใช้เมื่อ</th></tr></thead><tbody>
 <tr><td><b>Type 0</b></td><td>If + V1</td><td>V1</td><td>ความจริงทั่วไป · <i>If you heat ice, it melts.</i></td></tr>
 <tr><td><b>Type 1</b></td><td>If + V1</td><td>will + V1</td><td>เป็นไปได้ในอนาคต · <i>If it rains, I will stay home.</i></td></tr>
 <tr><td><b>Type 2</b></td><td>If + V2 (were)</td><td>would + V1</td><td>สมมติตรงข้ามปัจจุบัน · <i>If I were rich, I would travel.</i></td></tr>
 <tr><td><b>Type 3</b></td><td>If + had V3</td><td>would have V3</td><td>สมมติตรงข้ามอดีต · <i>If I had studied, I would have passed.</i></td></tr></tbody></table></div>
 <ul style="margin-top:12px"><li><b>Unless</b> = if … not · <i>Unless you hurry, you will be late.</i></li>
 <li><b>wish:</b> ปัจจุบันใช้ V2 (<i>I wish I had more time.</i>) · อดีตใช้ had V3</li></ul>
 <p class="tip"><b>จำ:</b> Type 2 ใช้ were กับทุกประธาน (If I were, If he were) และห้ามใส่ will ใน If-clause</p>`],
 ["3.2","อ่านจับใจความสั้น",`<ul><li><b>Main idea:</b> อ่านประโยคแรกและประโยคสุดท้ายของย่อหน้าก่อน มักบอกใจความหลัก ตัวเลือกที่แคบหรือกว้างเกินไปคือตัวหลอก</li>
 <li><b>Detail:</b> จับคำสำคัญในคำถาม แล้ว scan หาคำนั้นหรือคำพ้องในบทความ</li>
 <li><b>Vocabulary in context:</b> เดาความหมายจากประโยครอบข้าง แทนคำในตัวเลือกลงไปแล้วอ่านดูว่าเข้ากันไหม</li>
 <li><b>Inference:</b> คำตอบต้องมีหลักฐานในบทความ ห้ามใช้ความรู้นอกบทความ</li>
 <li>คำเชื่อมบอกทิศ: however / but = กลับความ · therefore / so = ผลลัพธ์ · for example = ตัวอย่าง</li></ul>
 <p class="tip"><b>ฝึกทุกวัน:</b> อ่านข่าวภาษาอังกฤษสั้นๆ วันละ 1 เรื่อง แล้วสรุปใจความเป็นภาษาไทย 1 ประโยค</p>`],
 ["3.3","เปรียบเทียบเชิงปริมาณ (TGAT2)",`<p>โจทย์ให้ปริมาณ A กับ B แล้วถามว่า A &gt; B, A &lt; B, A = B หรือสรุปไม่ได้</p>
 <ul><li>ถ้ามีตัวแปร ให้ลองแทนค่าหลายแบบ: จำนวนบวก ลบ ศูนย์ เศษส่วนระหว่าง 0 กับ 1 ถ้าผลกลับข้างได้ ตอบ “สรุปไม่ได้”</li>
 <li>ไม่ต้องคำนวณถ้าไม่จำเป็น ตัดส่วนที่เหมือนกันทั้งสองฝั่งออกได้</li>
 <li><b>เปอร์เซ็นต์:</b> เพิ่ม x% แล้วลด x% ได้น้อยกว่าเดิมเสมอ (ลดลง x²/100 %)</li></ul>
 <p class="tip"><b>กับดัก:</b> x² &gt; x ไม่จริงเสมอ เพราะถ้า 0 &lt; x &lt; 1 จะได้ x² &lt; x</p>`]
 ],
 pass:9,
 ex:[
 ["If it rains tomorrow, we ___ (cancel) the trip.","will cancel (Type 1)"],
 ["If I ___ (be) you, I would study harder.","were (Type 2 ใช้ were)"],
 ["If she had left earlier, she ___ (catch) the bus.","would have caught (Type 3)"],
 ["Water boils if you ___ (heat) it to 100°C.","heat (Type 0 ความจริงทั่วไป)"],
 ["___ you hurry, you will miss the train. (Unless / If)","Unless (= if you don't hurry)"],
 ["I wish I ___ (have) more free time now.","had (wish ปัจจุบันใช้ V2)"],
 ["<i>Passage:</i> Many cities are planting gardens on rooftops. Rooftop gardens reduce heat inside buildings, absorb rainwater, and give birds a place to live. However, they are expensive to build because roofs must be strong enough to carry soil and water. Experts suggest that governments offer tax reductions to owners who install them.<br><b>What is the main idea?</b>","สวนบนหลังคามีประโยชน์หลายอย่างแต่สร้างแพง จึงมีข้อเสนอให้รัฐช่วยสนับสนุน (ประโยคแรกบอกเรื่อง however บอกปัญหา ประโยคสุดท้ายบอกทางออก)"],
 ["จากบทความข้อ 7 ปัญหาของสวนบนหลังคาคืออะไร","สร้างแพง เพราะหลังคาต้องแข็งแรงพอรับน้ำหนักดินและน้ำ"],
 ["จากบทความข้อ 7 คำว่า <i>install</i> ใกล้เคียงกับข้อใด: remove / set up / sell","set up (ติดตั้ง)"],
 ["A: (0.5)²   B: 0.5   ข้อใดถูก","A &lt; B เพราะ 0.25 &lt; 0.5"],
 ["กำหนด x &gt; 0   A: x   B: x²   ข้อใดถูก","สรุปไม่ได้ · x = 0.5 ได้ A &gt; B แต่ x = 2 ได้ A &lt; B"],
 ["สินค้าขึ้นราคา 20% แล้วลดราคา 20% ราคาสุดท้ายเทียบกับราคาเดิมเป็นอย่างไร","ลดลง 4% เพราะ 1.2 × 0.8 = 0.96"]
 ]
}
};
MC[3] = [["math","อ่านบท 3.1–3.3 ครบ"],["math","ทำแบบฝึก 14 ข้อ ถูกอย่างน้อย 10 ข้อ"],
 ["python","เขียนแบบฝึก 8 ข้อให้รันได้จริง"],["python","มินิโปรเจกต์ To-do list เสร็จและเก็บไฟล์ไว้"],["python","ทำโจทย์ programming.in.th ที่ใช้ list อย่างน้อย 3 ข้อ"],
 ["tpat3","ทำแบบฝึก 10 ข้อ ถูกอย่างน้อย 7 ข้อ"],
 ["tgat","ทบทวนคำศัพท์ชุด 1–2 (60 คำ)"],["tgat","ทำแบบฝึก 12 ข้อ ถูกอย่างน้อย 9 ข้อ"]];
Object.assign(MV, {
 "math3-0":[["ฟังก์ชันเอกซ์โพเนนเชียลและลอการิทึม ตอน 1 (เพิ่มเติม ม.4 เล่ม 2)","Zi42_3EIhXo"],["ตอน 4: เลขชี้กำลังเป็นจำนวนตรรกยะ","lyKrLAENocI"]],
 "math3-1":[["เข้าใจ “ฟังก์ชันเอกซ์โปเนนเชียล” ใน 12 นาที","L6YrPqUkKZw"],["Expo Log ม.4 ปูพื้นฐาน","9syNtzgOobA"]],
 "math3-2":[["เอกซ์โพเนนเชียล ลอการิทึม (คณิตศาสตร์ ม.4-ม.6)","Ik9_-3iE4M4"]],
 "python3-0":[["สอนไพธอน: รู้จักตัวแปร list และการ slice","veVK4xU9E8o"],["สอน Python #02 List (แถม Tuple)","qeBTJiDF3tg"]],
 "python3-1":[["สอนไพธอน: การใช้ตัวแปรสตริงเบื้องต้น","ZORGnnz6MNQ"],["สอนไพธอน: String upper lower title split","TxkoB25ySgk"]],
 "python3-2":[["สอนไพธอน: String join() และ replace()","a5Tg6y29Zq4"],["การเข้าถึงข้อมูลแต่ละตัวใน list","UaO7F5Q0Yoc"]],
 "tpat33-0":[["กฏของนิวตัน สรุปใน 10 นาที","ILAeMFXXSoQ"],["ติวฟรี แรงและกฎการเคลื่อนที่ (ฟิสิกส์ ม.4)","YbnoI67iuu8"]],
 "tpat33-1":[["แรงเสียดทานสถิตและจลน์","amc_2guxMb4"],["การแตกแรงบนพื้นเอียง (EP.10/14)","Lyya0_XoA_0"]],
 "tgat3-0":[["ครูดิว: สรุป If-Clause 3 แบบ ใน 10 นาที","RhuelCjPQPc"],["Conditional Sentence type 0, 1, 2, 3","OpGAzoG_8Uw"]],
 "tgat3-1":[["ติว TGAT 1 ภาษาอังกฤษ EP 01","y_qzD7u_bpE"],["แตกศัพท์ Vocab + เทคนิค Reading TGAT1","V-APlsqz0fQ"]],
 "tgat3-2":[["TGAT2 พาร์ตความสามารถทางตัวเลข ตะลุยโจทย์","XntQPyYxeek"]]
});
