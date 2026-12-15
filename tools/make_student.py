"""학생용 주소(student.html) 만들기: index.html(교사용)을 고친 뒤 꼭 다시 실행하세요.
usage: python3 tools/make_student.py"""
import pathlib
root = pathlib.Path(__file__).resolve().parent.parent
s = (root / 'index.html').read_text(encoding='utf-8')
assert "/*ROLE*/'teacher'" in s
s = s.replace("/*ROLE*/'teacher'", "/*ROLE*/'student'", 1)
s = s.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<!-- 자동 생성 파일: index.html을 고친 뒤 tools/make_student.py로 다시 만드세요 -->', 1)
assert 'href="manifest.webmanifest"' in s
s = s.replace('href="manifest.webmanifest"', 'href="manifest-student.webmanifest"', 1)
(root / 'student.html').write_text(s, encoding='utf-8')
print('student.html 만들었어요')
