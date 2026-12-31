// ==UserScript==
// @name         Steam 整理助手
// @namespace    https://github.com/oXnMe
// @version      1.1.0
// @description  Steam 原生风格整理工具箱：按发行商/开发商批量忽略；批量取消愿望单、游戏关注、鉴赏家/创作者关注并退出群组；支持 Givee / GamesForFarm 任务自动补做、愿望单归类、ASF Demo 挂时长与移出库、存档保护及到期清理
// @author       oXnMe
// @license      MIT
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAQKADAAQAAAABAAAAQAAAAABGUUKwAAAgwUlEQVR4Ae17aYAcZbnu09Xr9DI9+5bMZJJMJgmTTDLZdwIxAQLZuCEoBwQURNCrchDQ63IUj0euHvTK1YOigQOCRFAEZAuQhOz7vi+z73tPd0/vXXWe9+uZIREMkYvnz+UjNdVVXVX9vc+7Pe/7FcAn4xME/r9GwPTfJX1+fqUr7s7I0vVIlslk8uiGJc2STBqGKRmC1danRdHrNlt76urejfx3zUl+5x8GQFbR9OKY1TzdBG0uf6bKZDaXmiy2bJNJc2kWi9lkMgOGDl3XuUvEdcMImgy9w0gmq2EYB8yaaUciHNwbaNnf9Y8E5GMFwFM0NUe3WK8FzGssVtvstPSMTGdmHszOdFjsaYCmwWSyIpmIU+gkEklu8Tj0eBR6IoZkLIpkPMbjMJLRCIxktJUIvWs2jN97dbzzj7COjwUA74gZIxO6+U6z1XazKzO3OHfEGHjzh8HicCOaMBCJRChYHPFYak+F8zOFTiYoZJIyJsA/VLxYg8GPSZ5PAZPkPXosBFMidtgwEo85gr5n2tuP9H9cVvH/BIC3ZF5m0kjea7Y77s4tKcsZPn4y3DkFMGkW+PsCiEWjFD6MOAEQTcdF0xROj1HbFJB/FAj8w/MivE4LMXhap3zGgIwGwUjQIsK8LwyTHjtsTsQf6q7Z8uLHAcJHBsAzct4yKuzHucWjxl02ewHcucMRoyL7+4PoDwYRi0S5RajpGIGg5hMpjYsliED0e2UVVDtlpcYJgoSk1F4MQo5Tg2f5lXzHmEHLMeIhsZDfW8LhB7qbdjYPXvdR9n83AGVlZfbWWN5DNofr65fNWaiVVFTBYEDr81HoaAwRCiv7GCcaJRji0wKACC2mr1PryrxpAUogCiXalomI0GpCdAODlqDAEanUSU1dL0Aoi6E1GbH+GprGXX01296Ryz7KUI++1BvzR8/JC0aNtVlFxdfNvGYl0rIL4OsNIBSimcdo4hQ8HA4pIWPREBLK9KPK38XcU6YuZj8ABAUWEFKDQtMamAmU4AYFNSnroGuYNGUBCgm5huDIVxI4EQuHtWT8az3Vmx6/VDnOv+6SAcgonVUa17U/Dh9TMXXWtauQ0BwU3odQmJoORxCllhMEQTSfpO/HCYCK9rSAhER90bwugkvgExd4T3CxcAmAPDmIxcAcU4KqA86UKTQFkpyQY2aVZIJ+x6xh1uP/q/vMhh8N3HjJOybjDx+Zo6aWxJPWV0dNnDp59rLViCQ09IrmKXioP6QCXVKEDweRECAkYImW6f8isJ6kpnic5GfOWGyd8x/QNj8LQHEGkDiFSSQkIBrQROtqEB1eTfLEO1JWooSn28mZNBtBMNkkxS5yZo6IhLtrtg/ceEm7DwXAM2xGdsywvFJaUVU1c+n1CITi6PUFVGqL0PSjDHYitGg8Qc0P+rcEK8nrBs1UziXFXGkFJqRSnWhc4gXRwMjh+Zg3dSzmThmLijEl8KanMZhG0Bfop5ZNsJhT0yQMKgQIGGJAWc4Evj63E5vr00k9bOIWi5xZxQ0E4dAlSc+LLBe9cOpUa7LDtLZo5NjpM65egUB/FD4GO5m4aF58XuV2EVaRmVR+FxOng6bAED9XxxSesxZ9JglEgq5xzeVT8MV/WoppleXwZrj5TUrrBi2iobULf3lnN379+zdR09gGh90hPqDcQCRNEIBh3jhWTNPxy7062kJ2mO1Ok2HCLzLLF53rPbNh60VlG/jyohbgsRR/w5NVeM/s5WsQJ1YS6UOhELd+apfRXYKcEBVqV/xdIj7tXR2L0JL6ROvyvRAcGXGed9o1PPKtO/DD+2/HqJHFcDjs/EaEHzB38ogMrwszqiqwcvEMNLd04tjZBlgsFrEBxJLc6CoPLA5i0aIC9DT78G6dG4bZKtdYic/crMzCdYHuupD85sXG3wTAWzxjmsma9sTUxcutadmF6O3xIxIOK9NPUOORcH9KcKV9oa/0eYIgm2hQLEIFO5q/DBNSEd9qMWHtw1/FmhWLqU3mdQKyZech/PbZV7H2udfwxoZdaGpuQ16WFxkZHng8abj2yumoa2jBkVP1sFrNmFrUj29d7cdty7Nhsjkxe4yO8Z5uxpwk6v1OYmnJ1qFlhzpOv3Ix4eW7vwHAVKvVa3t2xMRpZcUTpqGnu5fkpl8JLxQ2HqEFSMDiZ/F/IS/i5yKwLoRHQBBz57GYq+R0+S8aieE7X74Rt376Op6Po4maveP+R/Dtn/wnqhtaGcc0mn4nnn91K57+0wakUdjpk8bCwv2CmROwYdshdPf24JZJ3bi+KgJvllk912qwduD8TrWZcazDBYMWRFuaZMst2xHtOF1zMRA+EID0ESM+4/Dm3Dth4TUIReLUNlOdSm2S3sTsmdq4if+LtlWkV3sJdimhVZQS4eXXxWfjCUwcU4xHH7oHNkbuzs5eXH/Hd3Hg2Dn89Lt342ffuxv3fHYZPnfj1Vh1zXx0dPXi4ceeR5rdhrkzKpGW5kSW14k/vbmHQS8Df9hrxzhnF8aMNuPF9f244enh2N2aQRegSHQFVpuaJdI7JUuL52akZ17tdmdm2x2WBrow/fS98f4gWFrqSBrmB4aNr4KupSEc9JPcpPh8jJoXajtYtYnfU2Jqe8D8hcNT84rG0ipE8NQwWAfE8ZmVV8Dl8fCUjod/uQ7H6devPfWvmD97Op/DWJI0YKYVVIwdgSd+ej/crjT84P8+h0/Nq8KUyeOwZH4Vxo8ehtO1rWiLpePhzSZMHdWKR7aWIKzbaDFCklI6dfRVoyrHP+GKBaMmWEm195/rw/467YjH7vlsbXPt4UEIBpPt4DE8ycKrHZ7sypwR5QgGmO4ovBQ1QmclzYnwYvo6NW1wkwCX2ggGf4hoqEAoDxRmJ5sMt8uhzJhn0dzUhmdffhdfvGUZhZ9G3yV7VEEydb1wCmGE3/mfNyHT68HTL27gE0xwuT2YPWUcK8wk7GYD53pdePuwDbV9abBaKApNX+dm9tViWXkYT903CXfPS8ea8Rq+eYUbn57kqnTbzU/l5+e71KT4530A6Cbtc1nDRyJBJCOktVEpaJjr44zwkssHI74QHYMEJ+Xr7wkujE+ETDE9IZqs7mgVmelODMvL4rEJx87UwxcI4torZvKYLiMkR4DiXobK87SmvPxszJ1egd2HTyvXk+9GjyiEworX9sct+N6WYmqfJq9R8xYbtHgQYxzt+NbN4xDv6cEz7zRi25kACVYCVblASYZlktXqmSbPknEBABkjq0ZYbLaFnrzh6PcHEFYcn8KzDJVyVFkAH2SiyQ8GOKV9Cp1SPAOfaJ2TTwmUkknMv4jCezwCvKHos4V+mu5hxOax/JP0NmgtMrHUMMHrdiHM4ClFlAy7VfxbgOLUqaS2sIus0UrlW5UFWH11uGVhLoalG3h9Vwse3dSLtTsD8IXBIJ6Egzhphi5+qMYFAOjJtPlWd6ZHUovkeMnrcdbzspd6XgKcpDuJ+hL4VN4Xzck25PMEgP+pSfK8uEq608GcfxscaSQzRGpYQY7S4qnqRk5CRWxBQA0lG++TQ8kwR07XoXRYAWx24QoGWrt9qjgShki1DwQ91gi0AFOkD5d5/Vg5rwi+pk4yRTMKMiwYX2gns4wRBB0dwWTY0LSTqV/7Kwsgi1rgSM8iJ9elyOImbE9oLrk987pMXiisKmmF6Q0cCwCEQFmwaFET7XAvwS7G6P/9f74Zc2dNToHHwFlRXoJxo4rw2+feVLHFbD6vyBkgTCarA+s378e+o+ewYvEsKpvxmm536GT9gLZF41Qnz6vvSJft/nrcOD8XmeYk41cU43I0/GhZNlZPcCAUjOOoz4z2fv0vjY3nhlLjeRZwg5npYwqsTpXeEmL24vP80dQ2mOMHAqDkeUV3JQsIx6e2BzRHIBUaYRZLt6xciDtuWkrhU9lHcHF53HjgrtXYvOcYHvjB40y1MVJ5BzSrBRo1rdns2L7nEO7+7q8wc1I5Vl87T4F/tq4Ve47VwS79RZq8STYFghXmWBDl7h4sn1OAvvYezl3c0oCdMaa3N4ymfg1b66M+Msh/4exEO2oMpUF3WVuWWbOXTCwbhua+GHoZA0TjZglSysfF7FObRHsJdqp252OUrgmIMgFlvOwDsk6YPrEMD3/z87SHFDgDv8moH8eNK67AmboW/ODRddh18BRuWnUlxpcVI8giaP3Wg3j2lS0YU1qEtT/+KjxuxgqC+ti6t9ETjMDpdJL2ijPT7GkBBgshW0c91izOR7ZdRzOLtVics6I/9QYS6KP/b6hjEReK/6iupe7U4DxkPwQAYsi1Z9gz/s9917OZ6cTLGw7g5U0HcKK6RRUuZrK5oQYFNX6+nw89kICJV0lPLzfTjV/+4B5kZHpU3SDXSKWSGpwcAfvu125G1YQy/Hzty/jez9fR9RjoOOn8nAx8+bPX4t7PLUNeTiYfqeGNjXvx1Cs7GEcIBgMoW+sU3saNVkDfH2nvwvK5E+Ejk+RyA3Un1aaOHn8CB9sTOBHJQaRi5l40/XRgDqndEAAUKcvtdFrTGakLCnJx723X4K7VC7D94Fm8sH4XNu48itaOHpamLE8lAKkhkVuElqAnJ8SX5ZDNwgdvx8SKMdQ2Y4eyCp4euE12qjgyEli2ZDaWXj4V9U3taOvyseqzqfI4UwSni4mWN2w/jLv/9Xe0RRY7VqY6SXfci/9LGWxtO4xVc7OQb0ugNcB4xR9Kshvd1hVBG/vHm5s1BIdPQ9SwjOFPb+I2NIYAoD950xil7TYGF2pCurROTmbx/EncKlmMtOGVDXtJRXfg8Kl68oIEbOToqSDC+pyCx5ghYjTv++9YjhtXXaGEFzzUkPiQQil1TBRUyozGmcaAUczvo0YX8zu5Q0GEPn8Ij7+wCY88vR4hmrTNkQaTldmAAJgkXhAEIxJEsakZ18+rQB8VlNBNnL5BV0kq099UF0N75lQkXflAoLUg9ePv/R0CIJGM2SUaCxVNTYIKEHVSINouSofn4iu3r8Bdn16C7ftP4oXXt+Pt7YfQ0tGrLs/L9mLGpDLl91+6ZaliiUPCy++J8O/JNvAbEjpTKU9k7qIA/aw7Gtt6sGX/aby44SBO1LbBTp+3M5VK4BOhBQQJgBIsTU0Hcd0UDwrTmCJbpUqlEuI6unqiON5l4GAkH7HiiaoXwepAmNgFYwgAhlM9STWK5gc1kLqSs+Y/nSYFRJXWr5w3GbI1NXfgFTYtmul3t69ZgrKSAqKvK75gYlEi9pFkMJQhREf+CqbKEFK+Qism4+Q1//6rV/DUy9tZ5+vwixC0fgst0Cm1gxI4ZfZcfFEWYLYRCLbH86K1WDV7FHwEjQKo57d1RdEVNmFDg45QyUwGSTtdjt0ns4UoXjiGALDqRlAmIo2GC0fKHMUKZMi8DZkdURlemI17bl2uzsvx+o278ZPfvISOngCmXFaKu29eiplTx0Gnmaf0LAsfAkIKDo0C1jK13ftv/4n1O0+S7EgqJGwUMs3BICeCS5BTmmfHh+5pJj8wkQ1qtjQYjfuxZLwVxWwmdTayJcep9wUJYL+OTQ0stz2VSKYPZxZjHKJlcw5/LdyAC4s4FosvEAgavT6/QliTsjKltNRexBThBzQnhzq1pRqfzPGS5xexavvt//4KvnjTVThe3YyrbnsIz7ywgZOltuRmeSDvF58X4V97Zw+W3vkw3tp1BmkuF12bQlrIAyTIKV4gQjtgpu9bnfze4YLV5YbVnc4ucAzZfSdxw+w89JMdJnWNbC+Bzp4wTvcksN+fgfiwqdQbLVq4gjRZuQAr8z5/8JvUcKaX2Ontd247Um/zsxmZl52ObG5c1VWTVvPnpSnd8ZT6PHCz7KhZ0W4me3vTqy7DTcsWoJq9vEeffg3XzJ2EgvxMlZrMfJ6kux/+x4u4/5F1DFQMpkxtks+VxjlZEZ7LbWozUdMW+czUbCUQ5jCF7W5ComYfRpuaMKuUVk3LNZFyt3RG0BIw8NI5He1FC6B78jgnWp1oX3hLrP/PweqdO8+b9XsdofThIxOGYb69M5jwbth1DM+/vgNHT9Wx7WzFME7elsYILJ0dsQDhBKLNocHP6lC+p2WwTnA4bJhTOQZPvvguz+lYzAaodHya2rpw53d+g7V/3s6YZldaF5BF6ybmdjNZXgoA7im4rCqL9rWoH6Zjb2BkcC/mFXZhzqgkXOk2vHXMj/VH/ahpj8DK39ndquOgqRzJ4qnUEoVn2pYWu0ELNcfjawPV248PTZsfhmJA5/F3g5ljP1XDZk2JjRoIhmNYRxD++MZOTBxbgtVXz8SqJbNQWlLI22jQUhTJk9Qf7ij5YJoTcHSmyfz8LFRdNgqHTzfyAhP2HzmL27/9OM42dsHJZodG/xZGJ8Lzj/J98X8V3cUN6OvmNAof6YXnxJ9w96rhuOH6a+B10ayTtGa24sOkeSfZ7HjxrWY8cyiAnoQT+sSZ1DqfKxlNYg61T39NGprprEz5/DEEgJxk2/ows8BC5aP8k+ZwKMFEgAMnavDoU6/jU3Mq8Zll8zFv2vhUv35A8woIAYPHktpUMuUP95HaZmd6ed6CP7+zHyfru5Duditti28qzatARwAYAwQAMX/1PoG4VYi5/dBfsHi2G0uvKoUl1MbUzIhu49TZoEmzGJhS7sSUwgJsnmDDt9f54Q92QXNncyIpkpYyS70tHO+pOV94+TwUA+TAlj2aBbu2xsRJiJFL4OAcFDewknjIMtiBk3V47i9b4aBrzJtZycATYnGS0pbQW2FEKt5SiG17j+PHT76Ou9YsJEcYg5//bj0a2v00fZItMXnxdbqBaHpQePF38XWLwWbL0dfh7j2HjJx81Ac9+P36TvxhYyfW7+nDiTN9iIQS8FiTcLPsJQNDqTfJhocZ7+5qQLJoYuo3KACVz0wU3tr1xiNPipznjwssIKbH9tiSFj+LnnQxSYWgOLUEEQqn0Vyd9FMJYhIjvnLbMhw4Xo1fP/c2Pn3dPFzOzm0629jSN9iy4xDu/O5aXDZqGG5ecTkOHz+H3ccbyOaY2obyuixmEABagPyGfLYKAGxvRfe+hmEjx6DyulsRSpgY3f0safvZowzgZG8X9tQ04Yk9dcjSejCjpBsrJxqYXZzEwvE2VOZ0Y1tPC8wFZL7MFoSA9F1/+3zBBz9fAEC4ekujbdyS3TSZxcqyRf3clElLKhFiQzzMnOCp2hb8+tk38dU7/ge2HziDW7/xGAryMjFmRD66uIBy+EwTKseOwJM//AJcDKDf+9WrCMZIr+n7wt81pjuzMDnRvvg9s4BYgtXlgdFwmA1OC4rmr0GLL4qObj8LnCTbAXFSXVaA3nx4vGS1o6oISB9ea63Fy384gsnednzpcrbSyJ00kiSZvhA7vlgRsSbj6weFPn9/gQvIF67cMrHJ5RKZZQlTPWXgDt3QMDIzikxHEr6YHbsOnUVpYSbuunk5rr18ovKAHn8/igqy8dV/ugqP3H8TvCyu7vvxc3hx83GV6zUSGRFeY3wRAITRqfzPaG9jjtd6GpA48jpsbHp2VR9Hy8nDCHe3Ihbwq76eLJuLa0oxJctrDPNwZORCT8tCnd+BNw+F0N7BVFlQASM9P0XJY6GNDX/+/s/PF3zwM5924cgfvSQv6nAc1dIkiUoMSFmARPZQ3IQH57epAPfwtkJYTVwwY7C85bo5JD9LMHY0WRfvkTAo/cSNe07hp797B3tONakyVvxbzF/orEp5ivgw9THHS7mdPLMD+T172S0ejykTs9Hb2YPWtiDq2uM41xhBdXMMTX62t8w5XPcZAUtmESxpHv6kBn9HE0Hycb4GLL21sLIrZKq8jlZD1hr1r2n4wzdfuFDS1NH7AJDTWRXLfga762t8rY2icPAqCagJ1gMv3dVBADQsezxXLVOJsNI6z6Cmy9nAKMjNQCSeRG1zN+o7A8x+bFVR25oEO2rbLMSGpi483yznpaTtqIVxaiMWjk3ivi/PQdlYlsKBTj6aGqYl8ibVlAkHY2ho9OPgaT87xT0ENoLmRD7i3pFIanZVCygA6D6Wxh2wVK0A32k4ZiSbZzS98DO2Rd4/PhCAvLIrRyec3v0mu8srzUYpMU3sAt1W1Ymf3MXJsVX2nSdDeOJIEaKkoBYTUaZ7JOhv0hwT97GKdlWwo4+Ty4upqxTHyG8l87NohLanCXrtboy2d+DzN03EiqXlPM+1h36f5G0Cxs4PHZFRVc1co3ZVTSJrAIwJXZ1h7NjdipfeacH2Bhe6TAWwZJcwi/D5DdugVVzFdwcstzQ8/41n3i966sz7YoCc7u+p7XXljs3irOeyWse0wiB+u7IGX1jpheZkDie7WjwxisU5NajvseCcj9zcyiguRYsIy81KQU0EQaNvm8nhFaenu2js3qD5OKxnN2KMfhx3rCjEt/55DqZUZcEU7lP1vURtkxRuaqHlPYKlepAkVIZ0fMhtXC4rxhZbsXy8gQXlhMrXirr6buIVY+uExD571FY3Yg92nnj3fUXQICAfaAHyZVH5spyo27nPsLtHZDgSmFXYi7tm+7BgBqkC48K+vX349225aj2ulwFR+giyulNeVgI3e/mHSJ7stG57XyNXvYKwJvuRroW4pq+jckw6rpxfglnTh8GdTm1yyU2tJQiPEOEJlGRfFVXFBcQR5QSFV5KnHFPFG91Ha+ljp4qFns5W/sbjcXx/XTeanJVhy6i5i849d+8F3J8Pu2D8TQDkqoJpN6xOmNOe1y1ppkjSjFxbEG9+oR7pNh1LflWCc0GvYmLSSKEzq27QqmvmYD4J0oOPrIPTdw7T7SewcmkZsrOcpNEZKBmeAU+6ZF9qiI0LXRZYpasssUAiPIONBN5Ev5+WI2+XDkxRhOeQBRnxc3UtfzPZ1U3LYRtMXs5iC9/hceBfnvVh7V77Y82nt92jbrrIHwnZf3O07Xvhj7Sn3wizc9oMdMS8ePWQnetxJlT3Z8DF2GQmMZJ0KZM2M/g0sEkyedwIEqBCRDS6C93glutH49qrhnE9wAmPQwRn7c6lsVBTA6LtpLaSOUR4+ScNko4Opi9aA7WvxBZ5OQfZdC7WKpDkG2nOxiOk8NKllva8xAudiyFm2HyNbFV9+LgoAOr2QPDrpnh4h1idjauvm+oy8Vp1DtMM/Zla42lql7GBk5XuzqmaFrS1d+PO1QthzizEkRYbewKnSVUZhJnL+xub0L3vMLr3HlT9BHtBAe9NUW5JZ8GaeiT5Foo1I0O5gKLkknjpAklZp+zn26JiLfLLYjmkwGq9kq27eFRc3QSPnanQaslR8/+QPx8YBM+/J9R9OpZRNPJtA9arzGZLbkPQhRp/Otf4eSu1Jis/K5bOx2RWfQe4iiMNya5eP25ffQX8XIo/VN+HM/uPofFUC44faEA2GAtYXnvHlcPBPqLUDmIAUjL7jp5UfuwpH6nOizDyT4Tlcj9C9U2wclHFzPJYhQQWQ0agT10SJQGTk/Y0G443xrH1ZORIV1/Py+fL8kGfPxQAuSnQctqfOeyyt5PQPkXCnisaS7V1aKL0UaGo996xiosaIZyu70BDWy+C5O2fW30l2qMWHGvww1dfi3u+NBsVs8uQlperLF4mLM+KB0Lo3HVQCZvFN0LkfUAlt/zhypS4V0zeTGttg6uUZEvMjtZiCPGh/8thf1eA6dVK+mLDvnMxbDnav7sn0Psav7rouCQA5An+5qM9nsLRr3OtaC6dvUhjAJJGgyxQdHT3IZ/dozvYMZaV3JME4cjZZtQzHixbNB1wZqD2yD7kpMUwYxpfph5Ib3zDE6G6OrTtOgR7dgZypkxQwgrpognA4JqkvIEigPTsOwZncRFsXjYACZz4vN7RrviAVHu+dh9cWW5WyWyGHoli77nIW72B3o3ypIuNSwZAHtLffMLnzRn9EpeiylnBjaP6aAHSSjfj6OkGjCUT/AxpcT5Nu7qxA4cIwk7WC2a7C33WbOzffBDdzZ2oHEVu0NWG/ZtOYN++VpTPGINcdo8kyMmQKK9HGCj5JqrV60XPkTPKyjInlFNwoiPa9/uY98kpOGJc+Q31hZCRn85AaMILO4I43ZJ4yhfooVldfPxdAMijgm0nQqHRnj+6jCwGf/McUl0Z6tW1nYdOcz2fb3UtrMKS2RVcw7OjhZVcNWlxwuqBnjMKxw7XY+fGY3hrWztO8Y2uG2+egKLReaJwkZwb3xxlhoi1tClXCbBr3HWqDgVzJ5NMsWwWjKjxeEsLe7xJMkfgDHsDdqcVmVkOxh0Dazf49c5g/N98fl+zzPli4+8GQD2srk7vr9u72VMycTvD0wS2rYskC8Sone0Hz+FsfRtyaQWLZlXg6nmVqOBSuJP+adASEnlj0W4t5eJHAAWOAGZOL0JOFstiyfdMY9H2DkQamuEqzIWvpRdHtp5D2fwJcBVkpbTPDJDo7GBjlOSHNYWfy97PbAlg/uQMOPn2w8GaGJ7bFqztjfQ/1N/fz5x78fHRABh4ZrB+f53HU/6s2WntEyBY8HgEiLqWHry79yR2HD6HpvZeCu9ACdcQZB1BAlpLmK6TV0bOwIbmK4f4zpAfGU4Tuz+t0Lo74S7KQUNdHyvJOkxdMBKlk0vZY6Tq6Wo631sKV9eymGLA4wuX//GGX714ubDSJeUBfvFGkEE3srahtelDA6CIoYLtxTG6tG+HX3fvMD1u+YJutt5qsthHiJ8yjAkvUUUQ8zKrRzY9qGmpFST3KY/vbYap/gDSAzWoyI1h3mQv3NTks5v6sPKaEtz5eXZ1+AKkosFcMQoePQ4bCymb24o3DsYpsB9PfDELjH/43ZYoj32tsbAx63hLTcOlzPxjA2Dwx4Yt+mw2HAXXkQKuoWvMoeNmqK4Ps4UIL+RJrCA1uKfFCAfQ2O83Ompg9rPfwOxgCXViUrGOyRWZXHJzID+TGmfg1EiozOwwHWpI4Bev+1FWyPcIx9pwoCaKfTXR2kgicfupurrNg/P5sP3gTD7suo/0/cil941IWJyz2eqay4jJ/3XOMoIPymIKTRPGL8FTUVymeVpEH99QIy/Gaa4y7dHaj+02n9xQTIQWknVeZrdphQ6bxa1ZNHMioUcDoUQ1q9JdfOegiP9jVoiJY1/Cpr9UW1vL3Hjp4x8KwF9PY9QND3q1uDVHN1syY3rSZTHbKL8R5vvDfj3W153R4O/dv//xDwxc8m6fx+NxJhJ2AtAXa2pq6vnr539y/AkCnyDwdyPwXzhvVT5K2kraAAAAAElFTkSuQmCC
// @match        https://store.steampowered.com/*
// @match        https://steamcommunity.com/groups/*
// @match        https://steamcommunity.com/gid/*
// @match        https://givee.club/*
// @match        https://give.gamesforfarm.com/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_notification
// @connect      steamcommunity.com
// @connect      store.steampowered.com
// @connect      givee.club
// @connect      give.gamesforfarm.com
// @connect      *
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    // --- 社区群组退群跳板 ---
    if (location.hostname === 'steamcommunity.com') {
        if (location.hash === '#sc-auto-leave') {
            const leaveForm = document.getElementById('leave_group_form');
            if (leaveForm) leaveForm.submit();
        }
        return;
    }

    if (window.__stkBoot) return;
    window.__stkBoot = true;

    // --- 配置与常量 ---
    const CFG = {
        pageSize: 50,
        maxPages: 60,
        gap: 700,
        cleanGap: 300,
        taskGap: 450,
        retry: 2,
        historyMax: 10,
        listMax: 400,
        taskMax: 500
    };

    const HISTORY_KEY = 'spi.history.v1';
    const TASK_KEY = 'stk.tasks.v1';
    const FAB_POS_KEY = 'stk.fab.pos.v1';
    const SPEED_KEY = 'stk.speed.v1';
    const ASF_CFG_KEY = 'stk.asf.cfg.v1';
    const ASF_IDLE_KEY = 'stk.asf.idle.v1';
    const WISH_CAT_KEY = 'stk.wish.cat.v1';
    const WISH_CAT_ON_KEY = 'stk.wish.cat.on.v1';
    const DEFAULT_WISH_CAT = '抽奖';
    const SPEED_PRESETS = {
        '1200': { label: '慢速', gap: 1200, cleanGap: 600, taskGap: 800 },
        '700':  { label: '标准', gap: 700,  cleanGap: 300, taskGap: 450 },
        '350':  { label: '快速', gap: 350,  cleanGap: 150, taskGap: 250 }
    };
    const SKIP_PATH = /^\/(dynamicstore|api|login|checkout|account\/|agecheck|widget|events|promos)/;
    const TAB_ORDER = ['ignore', 'clean', 'task', 'settings'];

    const TASK_SITES = {
        'givee.club': 'givee',
        'give.gamesforfarm.com': 'gamesforfarm'
    };
    const TASK_KINDS = ['instant', 'giveaway', 'normal', 'needsAnalysis'];

    const TAG_TEXT = {
        ignored: '已忽略',
        owned: '已拥有',
        wish: '愿望单'
    };
    const TYPE_LABEL = {
        app: '游戏',
        curator: '鉴赏家',
        creator: '开发商/发行商',
        group: '群组'
    };
    const TASK_KIND_LABEL = {
        instant: '即时领 Key',
        giveaway: '抽奖活动',
        normal: '普通任务 · 3 天',
        needsAnalysis: '待分析'
    };
    const TASK_SITE_LABEL = {
        givee: 'Givee',
        gamesforfarm: 'GamesForFarm'
    };

    const C_OK = '#a4d007';
    const C_BAD = '#e37b7b';
    const C_MUTE = '#8facc4';

    const APP_LINK = /store\.steampowered\.com\/(?:agecheck\/)?app\/(\d+)/i;
    const CURATOR_LINK = /store\.steampowered\.com\/curator\/(\d+)/i;
    const CREATOR_LINK = /store\.steampowered\.com\/(?:developer|publisher|dev|pub)\/([^/?#"'<>\s]+)/i;
    const GROUP_LINK = /steamcommunity\.com\/(?:groups\/([^/?#"'\s]+)|gid\/(\d+))/i;
    const CREATOR_TYPES = ['creator', 'developer', 'publisher'];
    const CREATOR_ACTION_RE = /(?:关注|follow|подпи[сш][а-яё]*).{0,16}(?:开发商|发行商|创作者|开发者|发行者|developer|publisher|creator|разработчик[а-яё]*|издател[а-яё]*)|(?:开发商|发行商|创作者|开发者|发行者|developer|publisher|creator|разработчик[а-яё]*|издател[а-яё]*).{0,16}(?:关注|follow|подпи[сш][а-яё]*)/i;
    const WISHLIST_RE = /愿望单|wishlist|список\s*желаем|в\s*желаем|вишлист|желаемое/i;
    const FOLLOW_WORD_RE = /关注|\bfollow\b|подпи[сш]|отслежив/i;
    const FOLLOW_GAME_RE = /关注\s*steam\s*游戏|关注游戏|followgame|follow\s+(?:this\s+)?(?:steam\s+)?game\b|подпи[сш][а-яё]*\s+на\s+игр/i;
    const CURATOR_RE = /鉴赏家|curator|куратор/i;
    const GROUP_RE = /steam\s*组|加入.*群组|join\s+.*group|steam\s*group|вступ[а-яё]*\s+в\s+групп|групп[а-яё]*\s+steam/i;
    const PLAYTIME_RE = /\bplay\b|playtime|游玩|试玩|挂机|挂时长|时长|сыгра[йт]|игра[йт]|поигра/i;
    const DEMO_HINT_RE = /\bdemo\b|试玩|демо/i;
    const NON_ACTION_APP_RE = /评测|review|announcement|公告|forum|论坛|workshop|创意工坊|paid\s+games|level|等级|уров|обзор|объявлен/i;

    // --- 工具函数 ---
    let ui = null;

    const root = () => (ui ? ui.shadow : document);
    const $ = (sel, r) => (r || root()).querySelector(sel);
    const $$ = (sel, r) => Array.prototype.slice.call((r || root()).querySelectorAll(sel));

    function sleep(ms) {
        return new Promise((r) => setTimeout(r, ms));
    }

    function ht(s) {
        return String(s == null ? '' : s)
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#0?39;/g, "'")
            .replace(/&nbsp;/g, ' ');
    }

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function err(msg, stage) {
        const e = new Error(msg);
        e.stage = stage || '';
        return e;
    }

    function num(n) {
        return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function uniq(list) {
        return list
            .map((s) => String(s || '').trim())
            .filter((v, i, arr) => v && arr.indexOf(v) === i);
    }

    function splitNames(text) {
        return String(text || '')
            .split(/[\n\r;]+/)
            .map((s) => s.replace(/\s+/g, ' ').trim())
            .filter((s, i, arr) => s && arr.indexOf(s) === i);
    }

    function setBtnText(el, text) {
        if (!el) return;
        el.textContent = text;
        el.innerText = text;
    }

    function toLocalIso(input) {
        const d = input instanceof Date ? input : new Date(input == null ? Date.now() : input);
        if (!Number.isFinite(d.getTime())) return '';
        const pad = (n) => String(n).padStart(2, '0');
        const off = -d.getTimezoneOffset();
        const sign = off >= 0 ? '+' : '-';
        const abs = Math.abs(off);
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
            + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
            + sign + pad(Math.floor(abs / 60)) + ':' + pad(abs % 60);
    }

    function formatShortTime(iso) {
        if (!iso) return '';
        const ts = Date.parse(iso);
        if (Number.isFinite(ts)) {
            const d = new Date(ts);
            const pad = (n) => String(n).padStart(2, '0');
            return pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
        }
        return String(iso).slice(5, 16).replace('T', ' ');
    }

    function formatTaskTitle(url, site) {
        try {
            const u = new URL(url);
            if (site === 'givee') {
                const m = u.pathname.match(/\/event\/(\d+)/i);
                if (m) return 'Givee 活动 #' + m[1];
            } else if (site === 'gamesforfarm') {
                const n = u.searchParams.get('n');
                if (n) return 'GamesForFarm #' + n;
            }
            return (u.pathname + u.search).replace(/^\/+/, '') || url;
        } catch (e) {
            return url;
        }
    }

    function normCreatorId(v) {
        let s = String(v == null ? '' : v).trim().toLowerCase();
        try { s = decodeURIComponent(s); } catch (e) {}
        return s;
    }

    function targetSteamUrl(t) {
        if (t.type === 'app') return 'https://store.steampowered.com/app/' + t.id + '/';
        if (t.type === 'curator') return 'https://store.steampowered.com/curator/' + t.id + '/';
        if (t.type === 'creator') return 'https://store.steampowered.com/developer/' + encodeURIComponent(t.id) + '/';
        return /^\d{10,20}$/.test(String(t.id))
            ? 'https://steamcommunity.com/gid/' + t.id
            : 'https://steamcommunity.com/groups/' + encodeURIComponent(t.id);
    }

    // --- 会话与网络请求 ---
    // 隔离环境下 g_sessionID 可能不可见，优先读 cookie
    function sessionId() {
        const m = document.cookie.match(/(?:^|;\s*)sessionid=([^;]+)/);
        if (m) return decodeURIComponent(m[1]);
        try {
            if (window.g_sessionID) return String(window.g_sessionID);
        } catch (e) {}
        return '';
    }

    async function httpGet(url) {
        const res = await fetch(url, { credentials: 'same-origin' });
        const text = await res.text();
        return { ok: res.ok, status: res.status, text };
    }

    async function httpPost(url, form) {
        const res = await fetch(url, {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                'X-Requested-With': 'XMLHttpRequest'
            },
            body: form.toString()
        });
        const text = await res.text();
        return { ok: res.ok, status: res.status, text };
    }

    async function withRetry(fn, times) {
        let last = null;
        for (let i = 0; i <= times; i++) {
            try {
                return await fn();
            } catch (e) {
                last = e;
                if (i < times) await sleep(600 + i * 900);
            }
        }
        throw last;
    }

    const fetchWithTimeout = async (url, options, ms) => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), ms);
        try {
            return await fetch(url, Object.assign({}, options, { signal: controller.signal }));
        } finally {
            clearTimeout(timer);
        }
    };

    const describeStatus = (status) => {
        if (status === 401) return '未登录 401';
        if (status === 403) return '会话失效 403';
        if (status === 404) return '无此条目 404';
        if (status === 429) return '请求过快 429';
        if (status >= 500) return '服务端异常 ' + status;
        return 'HTTP ' + status;
    };

    const describeError = (e) => (e && e.name === 'AbortError') ? '超时' : '网络/被拦截';

    const gmGet = (url, timeout) => new Promise((resolve) => {
        GM_xmlhttpRequest({
            method: 'GET',
            url,
            timeout: timeout || 20000,
            headers: {
                'Cache-Control': 'no-cache, no-store, max-age=0',
                Pragma: 'no-cache'
            },
            anonymous: false,
            onload: (res) => resolve(res.status >= 200 && res.status < 400 ? (res.responseText || '') : null),
            onerror: () => resolve(null),
            ontimeout: () => resolve(null)
        });
    });

    const gmGetPage = (url, timeout) => new Promise((resolve) => {
        GM_xmlhttpRequest({
            method: 'GET',
            url,
            timeout: timeout || 25000,
            headers: {
                'Cache-Control': 'no-cache, no-store, max-age=0',
                Pragma: 'no-cache'
            },
            anonymous: false,
            onload: (res) => resolve({
                status: res.status,
                finalUrl: res.finalUrl || '',
                html: res.responseText || ''
            }),
            onerror: () => resolve(null),
            ontimeout: () => resolve(null)
        });
    });

    const downloadCommunityGames = () => new Promise((resolve) => {
        GM_xmlhttpRequest({
            method: 'GET',
            url: 'https://steamcommunity.com/my/games?tab=all',
            timeout: 60000,
            onload: (res) => resolve(res.responseText || ''),
            onerror: () => resolve('')
        });
    });

    const pickErrorText = (html) => {
        if (!html) return '';
        const title = ((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '').replace(/\s+/g, ' ').trim();
        const ctn = ((html.match(/id=["']error_ctn["'][^>]*>([\s\S]{0,800}?)<\/(?:div|h1|p|h2)>/i) || [])[1] || '');
        const body = (ctn || html)
            .replace(/<script[\s\S]*?<\/script>/gi, ' ')
            .replace(/<style[\s\S]*?<\/style>/gi, ' ')
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        return [title, body].filter(Boolean).join(' · ').slice(0, 240);
    };

    const requestLeaveGroupViaForm = (form, sessionID, referer, extraHeaders) => new Promise((resolve) => {
        const fields = Object.assign({}, form.fields);
        const hasSid = ['sessionid', 'sessionID', 'sessionId'].some((k) => fields[k] != null);
        if (!hasSid && sessionID) fields.sessionid = sessionID;

        const url = /^https?:\/\//i.test(form.action)
            ? form.action
            : 'https://steamcommunity.com' + (form.action.charAt(0) === '/' ? '' : '/') + form.action;

        const headers = { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' };
        if (extraHeaders) Object.assign(headers, extraHeaders);
        if (referer && !headers.Referer) headers.Referer = referer;

        GM_xmlhttpRequest({
            method: 'POST',
            url,
            headers,
            anonymous: false,
            data: new URLSearchParams(fields).toString(),
            timeout: 20000,
            onload: (res) => {
                if (res.status >= 200 && res.status < 400) return resolve({ ok: true });
                resolve({
                    ok: false,
                    status: res.status,
                    reason: describeStatus(res.status),
                    detail: pickErrorText(res.responseText),
                    sent: Object.keys(fields).join(', ')
                });
            },
            onerror: () => resolve({ ok: false, reason: '网络/被拦截' }),
            ontimeout: () => resolve({ ok: false, reason: '超时' })
        });
    });

    // --- 账号数据 ---
    async function getUserProfile() {
        const r = await httpGet('/dynamicstore/userdata/?t=' + Date.now());
        if (!r.ok) throw err('读取账号数据失败 HTTP ' + r.status, 'profile');
        let j;
        try {
            j = JSON.parse(r.text);
        } catch (e) {
            throw err('账号数据不是 JSON', 'profile');
        }
        const list = (v) => (Array.isArray(v) ? v : v && typeof v === 'object' ? Object.keys(v) : []);
        return {
            ignored: new Set(list(j.rgIgnoredApps).map(Number)),
            owned: new Set(list(j.rgOwnedApps).map(Number)),
            wishlist: new Set(list(j.rgWishlist).map(Number))
        };
    }

    // rgCurators 可能为对象或数组
    const toCuratorSet = (raw) => {
        const set = new Set();
        if (Array.isArray(raw)) {
            raw.forEach((v) => {
                const id = (v && typeof v === 'object') ? v.clanid : v;
                if (id != null) set.add(String(id));
            });
            return set;
        }
        if (raw && typeof raw === 'object') {
            Object.keys(raw).forEach((k) => {
                const v = raw[k];
                set.add(String((v && typeof v === 'object' && v.clanid != null) ? v.clanid : k));
            });
            return set;
        }
        return null;
    };

    const toCreatorSet = (raw) => (Array.isArray(raw) ? new Set(raw.map(String)) : null);

    const requestUserState = async () => {
        try {
            const res = await fetchWithTimeout('https://store.steampowered.com/dynamicstore/userdata/?_=' + Date.now(), {
                credentials: 'include'
            }, 20000);
            if (!res.ok) return null;
            const data = await res.json().catch(() => null);
            if (!data) return null;

            // 未登录时同样返回 200 空数组
            const isEmpty = (v) => !v || (Array.isArray(v) ? v.length === 0 : Object.keys(v).length === 0);
            if ([data.rgWishlist, data.rgOwnedApps, data.rgFollowedApps, data.rgCurators, data.rgCreatorsFollowed].every(isEmpty)) return null;

            return {
                wishlist: Array.isArray(data.rgWishlist) ? new Set(data.rgWishlist.map(Number)) : null,
                followed: Array.isArray(data.rgFollowedApps) ? new Set(data.rgFollowedApps.map(Number)) : null,
                owned: Array.isArray(data.rgOwnedApps) ? new Set(data.rgOwnedApps.map(Number)) : null,
                packages: Array.isArray(data.rgOwnedPackages) ? new Set(data.rgOwnedPackages.map(Number)) : null,
                curators: toCuratorSet(data.rgCurators),
                creators: toCreatorSet(data.rgCreatorsFollowed)
            };
        } catch (e) {
            return null;
        }
    };

    const gmUserState = async () => {
        const raw = await gmGet('https://store.steampowered.com/dynamicstore/userdata/?_=' + Date.now(), 20000);
        if (!raw) return null;
        let data;
        try { data = JSON.parse(raw); } catch (e) { return null; }
        const isEmpty = (v) => !v || (Array.isArray(v) ? v.length === 0 : Object.keys(v).length === 0);
        if ([data.rgWishlist, data.rgOwnedApps, data.rgFollowedApps, data.rgCurators, data.rgCreatorsFollowed].every(isEmpty)) return null;
        return {
            wishlist: Array.isArray(data.rgWishlist) ? new Set(data.rgWishlist.map(Number)) : null,
            followed: Array.isArray(data.rgFollowedApps) ? new Set(data.rgFollowedApps.map(Number)) : null,
            owned: Array.isArray(data.rgOwnedApps) ? new Set(data.rgOwnedApps.map(Number)) : null,
            packages: Array.isArray(data.rgOwnedPackages) ? new Set(data.rgOwnedPackages.map(Number)) : null,
            curators: toCuratorSet(data.rgCurators),
            creators: toCreatorSet(data.rgCreatorsFollowed)
        };
    };

    // --- 批量忽略 ---
    function parseRows(html) {
        const out = [];
        const re = /data-ds-appid="(\d+)"[\s\S]{0,3000}?<span class="title">([^<]*)<\/span>/g;
        let m;
        while ((m = re.exec(html))) out.push({ appid: Number(m[1]), name: ht(m[2]) });
        return out;
    }

    async function searchPage(name, kind, start) {
        const q = new URLSearchParams();
        q.set(kind, name);
        q.set('infinite', '1');
        q.set('start', String(start));
        q.set('count', String(CFG.pageSize));
        q.set('ignore_preferences', '1');
        const r = await withRetry(() => httpGet('/search/?' + q.toString()), CFG.retry);
        if (!r.ok) throw err('搜索失败 HTTP ' + r.status, 'search');
        let j;
        try {
            j = JSON.parse(r.text);
        } catch (e) {
            throw err('搜索返回非 JSON', 'search');
        }
        return { total: Number(j.total_count) || 0, items: parseRows(j.results_html || '') };
    }

    async function setIgnore(appid, on) {
        const form = new URLSearchParams();
        form.set('sessionid', sessionId());
        form.set('appid', String(appid));
        form.set('remove', on ? '1' : '0');
        form.set('snr', '1_7_7_ignore');
        form.set('ignore_reason', '0');
        const r = await httpPost('/recommended/ignorerecommendation/', form);
        let ok = false;
        try {
            ok = JSON.parse(r.text).success === true;
        } catch (e) {}
        return { ok: ok, status: r.status, text: r.text.slice(0, 160) };
    }

    function readHistory() {
        try {
            const j = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
            return Array.isArray(j) ? j : [];
        } catch (e) {
            return [];
        }
    }

    function writeHistory(list) {
        try {
            localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, CFG.historyMax)));
        } catch (e) {}
    }

    function upsertBatch(batch) {
        const list = readHistory();
        let hit = -1;
        for (let i = 0; i < list.length; i++) if (list[i].at === batch.at) hit = i;
        if (hit >= 0) list[hit] = batch;
        else list.unshift(batch);
        writeHistory(list);
    }

    function dropBatch(batch) {
        writeHistory(readHistory().filter((b) => b.at !== batch.at));
    }

    function lastBatch() {
        const list = readHistory();
        for (let i = 0; i < list.length; i++) if (!list[i].undone) return list[i];
        return null;
    }

    function markBatchUndone(batch) {
        const list = readHistory();
        for (let i = 0; i < list.length; i++) {
            if (list[i].at === batch.at) list[i].undone = true;
        }
        writeHistory(list);
    }

    function appIdOfPage() {
        const m = String(location.pathname).match(/\/app\/(\d+)/);
        return m ? m[1] : '';
    }

    function curatorIdOfPage() {
        const m = String(location.pathname).match(/\/curator\/(\d+)/);
        return m ? m[1] : '';
    }

    function creatorOfPage() {
        const m = String(location.pathname).match(/^\/(developer|publisher|dev|pub)\/([^\/?#]+)/i);
        if (!m) return null;
        const isPub = /^pub/i.test(m[1]);
        const raw = m[2];
        let name = raw;
        try { name = decodeURIComponent(raw); } catch (e) {}
        return {
            role: isPub ? 'publisher' : 'developer',
            label: isPub ? '发行商主页' : '开发商主页',
            raw: raw,
            name: name,
            url: 'https://store.steampowered.com/' + (isPub ? 'publisher' : 'developer') + '/' + raw + '/'
        };
    }

    function bundleOfPage() {
        const m = String(location.pathname).match(/^\/(bundle|sub)\/(\d+)/i);
        if (!m) return null;
        const isSub = m[1].toLowerCase() === 'sub';
        return { kind: isSub ? 'sub' : 'bundle', id: m[2], badge: (isSub ? '礼包 #' : '捆绑包 #') + m[2] };
    }

    async function pageInfo() {
        const appid = appIdOfPage();
        if (appid) {
            try {
                const lang = (window.g_Languages && window.g_Languages[0]) || 'schinese';
                const r = await httpGet('/api/appdetails?appids=' + appid + '&l=' + lang);
                const j = JSON.parse(r.text);
                const d = j && j[appid] && j[appid].success ? j[appid].data : null;
                if (d) {
                    const publishers = uniq(d.publishers || []);
                    const developers = uniq(d.developers || []);
                    if (publishers.length || developers.length) {
                        return { publishers: publishers, developers: developers };
                    }
                }
            } catch (e) {}
        }
        const out = { publishers: [], developers: [] };
        try {
            const u = new URL(location.href);
            const p = u.searchParams.get('publisher');
            const d = u.searchParams.get('developer');
            if (p) out.publishers.push(p);
            if (d) out.developers.push(d);
        } catch (e) {}

        const DEV_LABEL = /^(?:开发者|开发商|開發人員|開發商|developer|developers|開発元)\s*[:：]?$/i;
        const PUB_LABEL = /^(?:发行商|發行商|publisher|publishers|パブリッシャー)\s*[:：]?$/i;
        const linkName = (a, key) => {
            try {
                const href = a.getAttribute('href');
                if (href && href.indexOf('/search/') >= 0) {
                    const u = new URL(href, location.origin);
                    const v = u.searchParams.get(key);
                    if (v) return v.trim();
                }
            } catch (e) {}
            return String(a.textContent || '').replace(/\s+/g, ' ').trim();
        };

        // 递归遍历详情区（兼容捆绑包/礼包嵌套结构）
        const walkDetails = (rootEl) => {
            let cur = '';
            const walk = (node) => {
                if (!node) return;
                if (node.nodeType === 3 || node.tagName === '#TEXT') {
                    const txt = String(node.textContent || '').replace(/\s+/g, ' ').trim();
                    if (!txt) return;
                    if (DEV_LABEL.test(txt)) { cur = 'developers'; return; }
                    if (PUB_LABEL.test(txt)) { cur = 'publishers'; return; }
                    if (/^[^,，]{1,20}[:：]$/.test(txt)) cur = '';
                    return;
                }
                const tag = node.tagName ? node.tagName.toUpperCase() : '';
                if (tag === 'BR' || tag === 'HR') { cur = ''; return; }
                if (tag === 'A') {
                    const href = node.getAttribute('href') || '';
                    if (cur) {
                        const v = linkName(node, cur === 'publishers' ? 'publisher' : 'developer');
                        if (v) out[cur].push(v);
                    } else if (/\/(?:developer|dev)\//i.test(href)) {
                        const v = linkName(node, 'developer');
                        if (v) out.developers.push(v);
                    } else if (/\/(?:publisher|pub)\//i.test(href)) {
                        const v = linkName(node, 'publisher');
                        if (v) out.publishers.push(v);
                    }
                    return;
                }
                const hasChildEl = node.children && node.children.length > 0;
                if (!hasChildEl) {
                    const txt = String(node.textContent || '').replace(/\s+/g, ' ').trim();
                    if (DEV_LABEL.test(txt)) { cur = 'developers'; return; }
                    if (PUB_LABEL.test(txt)) { cur = 'publishers'; return; }
                    if (tag === 'B' || tag === 'STRONG' || /[:：]$/.test(txt)) cur = '';
                    return;
                }
                const kids = node.childNodes || [];
                for (let i = 0; i < kids.length; i++) walk(kids[i]);
                if (tag === 'P' || tag === 'DIV' || tag === 'LI' || tag === 'TR') cur = '';
            };
            walk(rootEl);
        };

        const rawContainers = []
            .concat($$('.details_block', document))
            .concat($$('.responsive_apppage_details_left', document))
            .concat($$('.package_details', document))
            .concat($$('.bundle_details', document));
        $$('.game_meta_data', document).forEach((m) => {
            $$('.block_content_inner', m).forEach((el) => rawContainers.push(el));
        });
        const containers = rawContainers.filter((el, idx) =>
            rawContainers.indexOf(el) === idx
            && !rawContainers.some((other) => other !== el && typeof other.contains === 'function' && other.contains(el))
        );
        containers.forEach(walkDetails);

        $$('.dev_row', document).forEach((row) => {
            const sub = $('.subtitle', row);
            const sum = $('.summary', row);
            if (!sub || !sum) return;
            const txt = String(sub.textContent || '').replace(/\s+/g, ' ').trim();
            const cur = DEV_LABEL.test(txt) ? 'developers' : (PUB_LABEL.test(txt) ? 'publishers' : '');
            if (!cur) return;
            $$('a', sum).forEach((a) => {
                const v = linkName(a, cur === 'publishers' ? 'publisher' : 'developer');
                if (v) out[cur].push(v);
            });
        });

        // 兜底解析 /search/ 厂商链接
        $$('a[href*="/search/"][href*="publisher="], a[href*="/search/"][href*="developer="]', document).forEach((a) => {
            try {
                const u = new URL(a.getAttribute('href'), location.origin);
                const p = u.searchParams.get('publisher');
                const d = u.searchParams.get('developer');
                if (p) out.publishers.push(p);
                if (d) out.developers.push(d);
            } catch (e) {}
        });
        return { publishers: uniq(out.publishers), developers: uniq(out.developers) };
    }

    // --- 批量清理 ---
    function parseTargets(text) {
        const out = [];
        const seen = new Set();

        const add = (type, id, url, label) => {
            const key = type + ':' + id;
            if (seen.has(key)) return;
            seen.add(key);
            out.push({ type, id, url, label });
        };

        const scan = (re, build) => {
            let m;
            while ((m = re.exec(text)) !== null) build(m);
        };

        scan(/\/app\/(\d+)/g, (m) => add('app', m[1],
            'https://store.steampowered.com/app/' + m[1] + '/', m[1]));
        scan(/\/curator\/(\d+)/g, (m) => add('curator', m[1],
            'https://store.steampowered.com/curator/' + m[1] + '/', m[1]));
        scan(/store\.steampowered\.com\/(?:developer|publisher|dev|pub)\/([A-Za-z0-9_.%~-]+)/gi, (m) => {
            const name = normCreatorId(m[1]);
            add('creator', name, 'https://store.steampowered.com/developer/' + encodeURIComponent(name) + '/', m[1]);
        });
        scan(/\/gid\/(\d{10,20})/g, (m) => add('group', m[1],
            'https://steamcommunity.com/gid/' + m[1], m[1]));
        scan(/steamcommunity\.com\/groups\/([A-Za-z0-9_.-]+)/g, (m) => add('group', m[1],
            'https://steamcommunity.com/groups/' + m[1], m[1]));

        text.split(/\r?\n/).forEach((line) => {
            const t = line.trim();
            if (/^\d{2,}$/.test(t)) add('app', t, 'https://store.steampowered.com/app/' + t + '/', t);
        });

        return out;
    }

    const parseLeaveForm = (html) => {
        const start = html.search(/<form[^>]*\bid=["']leave_group_form["'][^>]*>/i);
        if (start === -1) return null;

        const open = html.slice(start, html.indexOf('>', start) + 1);
        const action = (open.match(/\baction=["']([^"']+)["']/i) || [])[1];
        if (!action) return null;

        const bodyStart = start + open.length;
        const close = html.indexOf('</form>', bodyStart);
        const inner = close === -1 ? '' : html.slice(bodyStart, close);

        const fields = {};
        for (const m of inner.matchAll(/<input\b[^>]*>/gi)) {
            const name = (m[0].match(/\bname=["']([^"']+)["']/i) || [])[1];
            if (!name) continue;
            fields[name] = (m[0].match(/\bvalue=["']([^"']*)["']/i) || [])[1] || '';
        }
        return { action, fields };
    };

    // 登录页可能同时渲染加群与退群表单
    const readGroupState = (html) => {
        if (!html) return 'unknown';
        if (/g_steamID\s*=\s*false/.test(html)) return 'anon';
        const hasLeave = /leave_group_form/.test(html);
        const hasJoin = /join_group_form/.test(html);
        if (hasLeave && !hasJoin) return 'in';
        if (hasJoin && !hasLeave) return 'out';
        if (hasLeave && hasJoin) return 'both';
        return 'unknown';
    };

    const isGroupErrorPage = (html) => !!html
        && (/<title>[^<]*::\s*Error/i.test(html) || /id=["']error_ctn["']/i.test(html));

    const pickGroupId = (html) => {
        const m = html.match(/commentthread_Clan_(\d{10,20})/)
            || html.match(/(?:JoinGroup|LeaveGroup)\(\s*['"](\d{10,20})['"]/)
            || html.match(/OpenGroupChat\(\s*['"](\d{10,20})['"]/)
            || html.match(/Clan_(\d{10,20})/)
            || html.match(/\/gid\/(\d{10,20})/);
        return m ? m[1] : null;
    };

    const parseMyGroups = (html) => {
        if (!html) return null;
        const start = html.indexOf('id="search_results"');
        let scope = start === -1 ? html : html.slice(start);
        const end = scope.indexOf('id="footer"');
        if (end > 0) scope = scope.slice(0, end);

        const set = new Set();
        const re = /href="https?:\/\/steamcommunity\.com\/(?:groups\/([^"\/?#]+)|gid\/(\d{10,20}))"/g;
        let m;
        while ((m = re.exec(scope)) !== null) {
            if (m[1]) set.add(m[1].toLowerCase());
            else if (m[2]) set.add(m[2]);
        }

        const emptyBox = (html.match(/<div[^>]*id="search_results_empty"[^>]*>/i) || [])[0] || '';
        const emptyShown = !!emptyBox && !/display\s*:\s*none/i.test(emptyBox);
        if (set.size === 0 && !emptyShown) return null;

        return {
            set,
            count: set.size,
            sessionId: (html.match(/g_sessionID\s*=\s*["']([^"']+)["']/) || [])[1] || null
        };
    };

    const pickMySteamId = (html) => {
        if (!html) return null;
        const m = html.match(/g_steamID\s*=\s*["']?(\d{17})["']?/)
            || html.match(/"steamid"\s*:\s*"(\d{17})"/);
        return m ? m[1] : null;
    };

    const loadMyGroups = async (steamId) => {
        const tried = [];
        const urls = [];
        if (steamId) urls.push('https://steamcommunity.com/profiles/' + steamId + '/groups?_=' + Date.now());
        urls.push('https://steamcommunity.com/my/groups/?_=' + Date.now());

        for (const url of urls) {
            const page = await gmGetPage(url);
            if (!page) { tried.push('网络失败'); continue; }
            if (page.status !== 200) { tried.push('HTTP ' + page.status); continue; }
            if (/\/login(\/|\?|$)/.test(page.finalUrl)) { tried.push('被跳到登录页'); continue; }
            const parsed = parseMyGroups(page.html);
            if (parsed) return parsed;
            tried.push('页面里没有群组列表');
        }

        const me = await gmGetPage('https://steamcommunity.com/my/?_=' + Date.now());
        const id = me && me.status === 200
            ? (pickMySteamId(me.html) || (me.finalUrl.match(/\/profiles\/(\d{17})/) || [])[1])
            : null;
        if (id && id !== steamId) {
            cleanState.mySteamId = id;
            const alt = await gmGetPage('https://steamcommunity.com/profiles/' + id + '/groups?_=' + Date.now());
            if (alt && alt.status === 200) {
                const parsed = parseMyGroups(alt.html);
                if (parsed) return parsed;
            }
            tried.push('资料页群组 tab 里没有群组列表');
        } else if (!id) {
            tried.push('/my/ 读不到身份');
        }
        cleanState.lastGroupsError = tried.join(' / ') || '未知原因';
        return null;
    };

    // 通过 memberslistxml 获取 groupID64
    const resolveGroupInfo = async (target) => {
        const isGid = /^\d{10,20}$/.test(target.id);
        const vanity = isGid ? null : target.id;
        const baseUrl = isGid
            ? 'https://steamcommunity.com/gid/' + target.id
            : 'https://steamcommunity.com/groups/' + encodeURIComponent(target.id);
        const pageUrl = baseUrl + '/';

        const html = await gmGet(pageUrl + '?_=' + Date.now(), 20000);
        if (html && !isGroupErrorPage(html)) {
            const id = isGid ? target.id : pickGroupId(html);
            if (id) {
                return {
                    id,
                    vanity,
                    pageUrl,
                    state: readGroupState(html),
                    form: parseLeaveForm(html),
                    sessionId: (html.match(/g_sessionID\s*=\s*["']([^"']+)["']/) || [])[1] || null,
                    steamId: pickMySteamId(html)
                };
            }
        }
        if (isGid) {
            return {
                id: target.id, vanity, pageUrl,
                state: html ? 'error' : 'unknown',
                form: null, sessionId: null, steamId: pickMySteamId(html)
            };
        }
        const xml = await gmGet('https://steamcommunity.com/groups/' + encodeURIComponent(target.id) + '/memberslistxml/?xml=1', 20000);
        const xm = xml && xml.match(/<groupID64>(\d+)<\/groupID64>/);
        if (xm) {
            return { id: xm[1], vanity, pageUrl, state: 'unknown', form: null, sessionId: null, steamId: pickMySteamId(html) };
        }
        return null;
    };

    const requestRemoveWishlist = async (appId, sid) => {
        try {
            const formData = new FormData();
            formData.append('sessionid', sid);
            formData.append('appid', appId);
            const res = await fetchWithTimeout('https://store.steampowered.com/api/removefromwishlist', {
                method: 'POST',
                body: formData,
                credentials: 'include'
            }, 20000);
            if (!res.ok) return { ok: false, reason: describeStatus(res.status) };
            const data = await res.json().catch(() => null);
            if (!data) {
                return { ok: false, reason: res.redirected ? '被重定向（会话待续期）' : '返回网页而非数据' };
            }
            if (data.success === false) return { ok: false, reason: '接口拒绝' };
            return { ok: true };
        } catch (e) {
            return { ok: false, reason: describeError(e) };
        }
    };

    const requestUnfollowStore = async (appId, sid) => {
        try {
            const res = await fetchWithTimeout('https://store.steampowered.com/explore/followgame/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
                body: new URLSearchParams({ sessionid: sid, appid: appId, unfollow: '1' }).toString(),
                credentials: 'include'
            }, 20000);
            if (!res.ok) return { ok: false, reason: describeStatus(res.status) };
            const data = await res.json().catch(() => null);
            if (data === true || data === 'true') return { ok: true };
            if (data === false || data === 'false') return { ok: true, untouched: true };
            return { ok: false, reason: '响应异常' };
        } catch (e) {
            return { ok: false, reason: describeError(e) };
        }
    };

    const requestUnfollowCurator = async (clanId, sid) => {
        try {
            const res = await fetchWithTimeout('https://store.steampowered.com/curators/ajaxfollow', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: new URLSearchParams({ sessionid: sid, clanid: clanId, follow: '0' }).toString(),
                credentials: 'include'
            }, 20000);
            const data = await res.json().catch(() => null);
            if (!data || typeof data !== 'object') {
                const landed = typeof res.url === 'string' ? res.url : '';
                if (/\/login\//.test(landed)) return { ok: false, reason: '未登录 / 会话失效' };
                if (res.ok) return { ok: true };
                return { ok: false, reason: describeStatus(res.status) };
            }
            const raw = data.success !== undefined ? data.success : data.result;
            const code = typeof raw === 'object' && raw !== null ? Number(raw.result) : Number(raw);
            const msg = typeof data.msg === 'string' ? data.msg : '';
            if (code === 1) return { ok: true };
            if (code === 15) return { ok: false, reason: '未登录 / 会话失效', detail: msg };
            if (code === 84) return { ok: false, reason: '请求过快 84', detail: msg };
            if (Number.isFinite(code)) {
                return { ok: false, reason: '取关被拒 ' + code, detail: msg || 'HTTP ' + res.status };
            }
            return res.ok ? { ok: true } : { ok: false, reason: describeStatus(res.status) };
        } catch (e) {
            return { ok: false, reason: describeError(e) };
        }
    };

    // --- 任务存档 ---
    // 创作者主页名称 -> clanid 缓存
    const creatorClanCache = new Map();

    function creatorClanIdFromHtml(html) {
        const s = String(html || '');
        const m = s.match(/CuratorFollowBtn_(\d+)/)
            || s.match(/FollowCurator\(\s*(\d+)/)
            || s.match(/\/newshub\/group\/(\d+)/);
        return m ? m[1] : '';
    }

    async function resolveCreatorClanId(name) {
        const key = String(name == null ? '' : name).toLowerCase();
        if (!key) return '';
        if (/^\d+$/.test(key)) return key;
        if (creatorClanCache.has(key)) return creatorClanCache.get(key);
        const url = 'https://store.steampowered.com/developer/' + encodeURIComponent(key) + '/';
        let html = '';
        try {
            if (isTaskCrossOrigin()) html = await gmGet(url, 20000);
            else {
                const r = await fetchWithTimeout(url, { credentials: 'include' }, 20000);
                html = r.ok ? await r.text() : '';
            }
        } catch (e) { html = ''; }
        const id = creatorClanIdFromHtml(html);
        creatorClanCache.set(key, id);
        return id;
    }

    function taskSiteOf(url) {
        try {
            const h = new URL(url, location.href).hostname.toLowerCase();
            return TASK_SITES[h] || '';
        } catch (e) {
            return '';
        }
    }

    function taskUrlsOf(text) {
        const out = [];
        String(text == null ? '' : text).split(/[\s,;"']+/).forEach((s) => {
            const v = s.trim();
            if (taskSiteOf(v)) out.push(v.split('#')[0]);
        });
        return uniq(out);
    }

    const emptyTaskDb = () => ({ version: 1, exportedAt: '', records: [] });

    function readTaskDb() {
        let raw = '';
        try {
            if (typeof GM_getValue === 'function') raw = String(GM_getValue(TASK_KEY, '') || '');
        } catch (e) {}
        if (!raw) {
            try { raw = localStorage.getItem(TASK_KEY) || ''; } catch (e) {}
        }
        if (!raw) return emptyTaskDb();
        try {
            const j = typeof raw === 'string' ? JSON.parse(raw) : raw;
            const list = Array.isArray(j) ? j : (Array.isArray(j.records) ? j.records : []);
            return { version: 1, exportedAt: j.exportedAt || '', records: list.map(normRecord).filter(Boolean) };
        } catch (e) {
            return emptyTaskDb();
        }
    }

    function writeTaskDb(db) {
        db.exportedAt = toLocalIso();
        db.records = (db.records || []).slice(0, CFG.taskMax);
        const raw = JSON.stringify(db);
        try {
            if (typeof GM_setValue === 'function') { GM_setValue(TASK_KEY, raw); return; }
        } catch (e) {}
        try { localStorage.setItem(TASK_KEY, raw); } catch (e) {}
    }

    function mergeTargets(list) {
        const map = new Map();
        (list || []).forEach((t) => {
            if (!t) return;
            const k = t.type + '|' + t.id;
            const old = map.get(k);
            if (!old) {
                const fresh = { type: t.type, id: t.id, origin: t.origin };
                if (t.actions) fresh.actions = t.actions.slice();
                if (t.minutes > 0) fresh.minutes = Math.ceil(Number(t.minutes));
                if (t.subid) fresh.subid = String(t.subid);
                if (t.name) fresh.name = String(t.name);
                if (t.isDemo) fresh.isDemo = true;
                if (t.played) fresh.played = true;
                if (t.removed) fresh.removed = true;
                map.set(k, fresh);
                return;
            }
            if (t.actions) old.actions = uniq((old.actions || []).concat(t.actions));
            if (t.minutes > 0) old.minutes = Math.max(old.minutes || 0, Math.ceil(Number(t.minutes)));
            if (t.subid && !old.subid) old.subid = String(t.subid);
            if (t.name && !old.name) old.name = String(t.name);
            if (t.isDemo) old.isDemo = true;
            if (t.played) old.played = true;
            if (t.removed) old.removed = true;
            if (t.origin === 'user') old.origin = 'user';
        });
        return Array.from(map.values());
    }

    function normTarget(raw) {
        if (!raw || typeof raw !== 'object') return null;
        const kind = String(raw.type || '').toLowerCase();
        if (['app', 'wishlist', 'follow', 'playtime', 'curator', 'group'].concat(CREATOR_TYPES).indexOf(kind) < 0) return null;
        let id = String(raw.id == null ? '' : raw.id).trim();
        if (!id) return null;
        const type = (kind === 'wishlist' || kind === 'follow' || kind === 'playtime') ? 'app'
            : (CREATOR_TYPES.indexOf(kind) >= 0 ? 'creator' : kind);
        if (type === 'creator') id = normCreatorId(id);
        const t = { type: type, id: id, origin: raw.origin === 'user' ? 'user' : 'task' };
        if (type === 'app') {
            let acts = Array.isArray(raw.actions) ? raw.actions.slice()
                : [kind === 'follow' ? 'follow' : (kind === 'playtime' ? 'playtime' : 'wishlist')];
            if (kind === 'app' && !Array.isArray(raw.actions)) acts = ['wishlist'];
            t.actions = uniq(acts.filter((a) => a === 'wishlist' || a === 'follow' || a === 'playtime'));
            if (!t.actions.length) t.actions = ['wishlist'];
            const mins = Number(raw.minutes);
            if (Number.isFinite(mins) && mins > 0) t.minutes = Math.ceil(mins);
            if (raw.subid) t.subid = String(raw.subid).trim();
            if (raw.name) t.name = String(raw.name).trim();
            if (raw.isDemo) t.isDemo = true;
            if (raw.played) t.played = true;
            if (raw.removed) t.removed = true;
        }
        return t;
    }

    function normRecord(raw) {
        if (!raw || typeof raw !== 'object') return null;
        const taskUrl = String(raw.taskUrl || '').trim().split('#')[0];
        const site = String(raw.site || taskSiteOf(taskUrl)).toLowerCase();
        if (!taskUrl || (site !== 'givee' && site !== 'gamesforfarm')) return null;
        const kind = TASK_KINDS.indexOf(raw.kind) >= 0
            ? raw.kind
            : (site === 'givee' ? 'instant' : 'normal');
        return {
            taskUrl: taskUrl,
            site: site,
            kind: kind,
            completedAt: String(raw.completedAt || ''),
            drawAt: String(raw.drawAt || ''),
            note: String(raw.note || ''),
            targets: mergeTargets((Array.isArray(raw.targets) ? raw.targets : []).map(normTarget))
        };
    }

    function upsertTaskRecord(db, rec) {
        let hit = -1;
        for (let i = 0; i < db.records.length; i++) {
            if (db.records[i].taskUrl === rec.taskUrl) { hit = i; break; }
        }
        if (hit >= 0) {
            const old = db.records[hit];
            const keep = {};
            (old.targets || []).forEach((t) => { keep[t.type + '|' + t.id] = t; });
            rec.targets.forEach((t) => {
                const prev = keep[t.type + '|' + t.id];
                if (!prev) return;
                if (prev.origin === 'user') t.origin = 'user';
                if (prev.subid && !t.subid) t.subid = prev.subid;
                if (prev.name && !t.name) t.name = prev.name;
                if (prev.played) t.played = true;
                if (prev.removed) t.removed = true;
            });
            db.records[hit] = rec;
        } else {
            db.records.unshift(rec);
        }
    }

    function cleanableAt(rec) {
        if (!rec || rec.kind === 'needsAnalysis') return null;
        if (rec.site === 'givee' && rec.kind === 'giveaway') {
            const d = Date.parse(rec.drawAt);
            return Number.isFinite(d) ? d : null;
        }
        const base = Date.parse(rec.completedAt);
        if (!Number.isFinite(base)) return null;
        if (rec.site === 'gamesforfarm' && rec.kind === 'normal') return base + 3 * 86400000;
        return base;
    }

    function targetKey(t) {
        return t.type + '|' + t.id;
    }

    function parsePlaytimeMinutes(text, dataType) {
        const dt = String(dataType || '').toLowerCase();
        const t = ht(String(text || ''));
        const isPlay = dt === 'steam.game.playtime' || /playtime/.test(dt) || PLAYTIME_RE.test(t);
        if (!isPlay) return 0;
        const hm = t.match(/(\d+(?:\.\d+)?)\s*(?:h(?:our)?s?|小时|час(?:а|ов)?)(?![a-zа-яё])/i);
        if (hm) return Math.max(1, Math.ceil(Number(hm[1]) * 60));
        const mm = t.match(/(\d+(?:\.\d+)?)\s*(?:min(?:ute)?s?|分钟|分|мин(?:ут[аы]?)?|m)(?![a-zа-яё])/i);
        if (mm) return Math.max(1, Math.ceil(Number(mm[1])));
        if (dt === 'steam.game.playtime') {
            const nums = (t.match(/\b\d+\b/g) || []).map(Number).filter((n) => n > 0 && n <= 600);
            return nums.length ? nums[nums.length - 1] : 30;
        }
        return 0;
    }

    function taskActionsOf(text, dataType, href) {
        const dt = String(dataType || '').toLowerCase();
        const t = ht(String(text || '')).toLowerCase();
        const url = String(href || '');

        if (dt === 'steam.group.join' || dt === 'group' || dt === 'steam_group') return ['group'];
        if (/curator/.test(dt)) return ['curator'];
        if (/developer|publisher|creator/.test(dt)) return ['creator'];
        if (CURATOR_RE.test(t)) return ['curator'];
        if (CREATOR_ACTION_RE.test(t)) return ['creator'];
        if (GROUP_RE.test(t)) return ['group'];

        const playMin = parsePlaytimeMinutes(t, dt);
        const hasWish = dt === 'steam.game.wishlist' || /wishlist/.test(dt) || WISHLIST_RE.test(t);
        const hasFollowDt = dt === 'steam.game.follow' || /(?:^|[._-])follow(?:$|[._-])/.test(dt);
        const hasFollowText = FOLLOW_GAME_RE.test(t) || ((hasWish || APP_LINK.test(url)) && FOLLOW_WORD_RE.test(t));
        const appActs = [];
        if (hasWish) appActs.push('wishlist');
        if (hasFollowDt || hasFollowText) appActs.push('follow');
        if (playMin > 0) appActs.push('playtime');
        if (appActs.length) return appActs;

        if (CURATOR_LINK.test(url)) return ['curator'];
        if (CREATOR_LINK.test(url)) return ['creator'];
        if (GROUP_LINK.test(url)) return ['group'];
        if (APP_LINK.test(url) && !NON_ACTION_APP_RE.test(t) && !/review|forum|workshop/.test(dt)) {
            return ['wishlist'];
        }
        return [];
    }

    function maskedLink(href) {
        return !href || /^\?steam_login|^#|^javascript:|\/account\/auth/i.test(href);
    }

    function foreignLink(href) {
        return /youtube\.com|youtu\.be|t\.me|telegram|discord(?:\.gg|\.com)|vk\.com|twitter\.com|x\.com/i.test(href || '');
    }

    function targetFromSteamUrl(url, actions, meta) {
        const s = String(url || '');
        const acts = Array.isArray(actions) ? actions : (actions ? [actions] : []);
        let m = s.match(APP_LINK);
        if (m) {
            const appActs = uniq(acts.filter((a) => a === 'wishlist' || a === 'follow' || a === 'playtime'));
            const t = { type: 'app', id: m[1], actions: appActs.length ? appActs : ['wishlist'], origin: 'task' };
            if (meta && meta.minutes > 0) t.minutes = meta.minutes;
            if (meta && meta.isDemo) t.isDemo = true;
            return t;
        }
        m = s.match(CURATOR_LINK);
        if (m) return { type: 'curator', id: m[1], origin: 'task' };
        m = s.match(CREATOR_LINK);
        if (m) return { type: 'creator', id: normCreatorId(m[1]), origin: 'task' };
        m = s.match(GROUP_LINK);
        if (m) return { type: 'group', id: m[1] || m[2], origin: 'task' };
        return null;
    }

    function targetFromTask(actions, text, href, attrs, meta) {
        const acts = Array.isArray(actions) ? actions : (actions ? [actions] : []);
        if (!acts.length) return null;
        const direct = targetFromSteamUrl(href, acts, meta);
        if (direct) return direct;

        const attrStr = String(attrs || '');
        const appActs = uniq(acts.filter((a) => a === 'wishlist' || a === 'follow' || a === 'playtime'));
        if (appActs.length) {
            const m = attrStr.match(/data-steam-wishlist-appid=["'](\d+)["']/i);
            if (m) {
                const t = { type: 'app', id: m[1], actions: appActs, origin: 'task' };
                if (meta && meta.minutes > 0) t.minutes = meta.minutes;
                if (meta && meta.isDemo) t.isDemo = true;
                return t;
            }
        }
        const da = attrStr.match(/data-action=["']([A-Za-z0-9+/=]+)["']/i);
        if (da) {
            try {
                const decoded = atob(da[1]);
                const fromData = targetFromSteamUrl(decoded, acts, meta);
                if (fromData) return fromData;
            } catch (e) {}
        }
        if (maskedLink(href)) return { masked: true, actions: acts };
        return { redirect: href, actions: acts, meta: meta || null };
    }

    function parseTaskPage(html, url, now) {
        const site = taskSiteOf(url);
        if (!site || !html) return null;
        const stamp = Number.isFinite(now) ? now : Date.now();
        const countdown = html.match(/data-timeleft=["'](\d+)["']/i);
        let kind = site === 'givee' ? 'instant' : 'normal';
        if (site === 'givee' && (countdown || /确定参加/.test(html))) kind = 'giveaway';
        if (site === 'gamesforfarm' && (countdown || /抽奖|raffle/i.test(html) && !/Keep tasks completed/i.test(html))) {
            kind = 'needsAnalysis';
        }
        const drawAt = (kind === 'giveaway' && countdown)
            ? toLocalIso(stamp + Number(countdown[1]) * 1000) : '';

        const found = [];
        const pendingRedirects = [];
        let masked = 0;
        let total = 0;
        const collect = (text, rawHref, attrs, dataType) => {
            const href = ht(rawHref || '').trim();
            if (foreignLink(href)) return;
            const actions = taskActionsOf(text, dataType, href);
            if (!actions.length) return;
            total++;
            const mins = parsePlaytimeMinutes(text, dataType);
            const meta = mins > 0 ? { minutes: mins, isDemo: DEMO_HINT_RE.test(text) } : null;
            const t = targetFromTask(actions, text, href, attrs, meta);
            if (!t) return;
            if (t.masked) { masked++; return; }
            if (t.redirect) {
                try {
                    const absUrl = new URL(t.redirect, url).href;
                    pendingRedirects.push({ actions: t.actions, meta: t.meta, text: text, href: absUrl, attrs: attrs });
                } catch (e) {
                    masked++;
                }
                return;
            }
            found.push(t);
        };

        if (site === 'givee') {
            for (const row of html.matchAll(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi)) {
                const trAttrs = row[1] || '';
                const seg = row[2] || '';
                const label = seg.match(/<td[^>]*class=["'][^"']*\bevent-action-label\b[^"']*["'][^>]*>([\s\S]*?)<\/td>/i);
                if (!label) continue;
                const a = label[1].match(/<a\b([^>]*)>([\s\S]*?)<\/a>/i);
                const href = a ? ((a[1].match(/\bhref=["']([^"']*)["']/i) || [])[1] || '') : '';
                const plain = label[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
                const text = a ? ht(a[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim() : plain;
                const dataType = (seg.match(/\bdata-type=["']([^"']+)["']/i) || [])[1] || '';
                collect(text, href, trAttrs + ' ' + seg, dataType);
            }
        } else {
            html.split(/<div\s+class="game__content-tasks__task[^"]*"/i).slice(1).forEach((part) => {
                const attrs = (part.match(/^([^>]*)>/) || [])[1] || '';
                const seg = part.slice(0, 4000);
                const a = seg.match(/<a\b([^>]*)>([\s\S]*?)<\/a>/i);
                if (!a) return;
                const href = (a[1].match(/\bhref=["']([^"']*)["']/i) || [])[1] || '';
                const text = ht(a[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
                const rawType = (attrs.match(/\bdata-type=["']([^"']+)["']/i) || [])[1] || '';
                const dataType = /^none$/i.test(rawType) ? '' : rawType;
                collect(text, href, attrs + ' ' + seg.slice(0, 1200), dataType);
            });
        }

        const done = site === 'givee'
            ? (/registerkey\?key=|<input[^>]*readonly/.test(html) && !/id="submitEventActions"[^>]*disabled/.test(html))
            : (/\.js-get-key/.test(html) && !/js-get-key[^"]*inactive/.test(html)
                && !/game__content-tasks__task\s+"/.test(html));
        return {
            site: site, kind: kind, drawAt: drawAt,
            targets: mergeTargets(found),
            pendingRedirects: pendingRedirects,
            masked: masked, seen: total, done: done,
            warning: site === 'gamesforfarm' ? 'Keep tasks completed for at least 3 days' : ''
        };
    }

    const taskRedirectCache = new Map();

    // 解析任务站跳转链接（如 Givee 内部跳转地址 -> Steam 真实目标链接）
    function resolveTaskRedirect(href) {
        if (!href) return Promise.resolve('');
        if (taskRedirectCache.has(href)) return Promise.resolve(taskRedirectCache.get(href));
        return new Promise((resolve) => {
            GM_xmlhttpRequest({
                method: 'GET',
                url: href,
                timeout: 15000,
                headers: {
                    'Cache-Control': 'no-cache, no-store, max-age=0',
                    Pragma: 'no-cache'
                },
                anonymous: false,
                onload: (res) => {
                    const finalUrl = res.finalUrl || '';
                    if (targetFromSteamUrl(finalUrl, 'wishlist') || foreignLink(finalUrl)) {
                        taskRedirectCache.set(href, finalUrl);
                        return resolve(finalUrl);
                    }
                    const loc = ((res.responseHeaders || '').match(/^location:\s*(\S+)/im) || [])[1] || '';
                    if (loc && (targetFromSteamUrl(loc, 'wishlist') || foreignLink(loc))) {
                        taskRedirectCache.set(href, loc);
                        return resolve(loc);
                    }
                    if (/\/account\/auth|\?steam_login/i.test(finalUrl)) return resolve('');
                    const body = res.responseText || '';
                    const meta = (body.match(/<meta[^>]*http-equiv=["']refresh["'][^>]*url=([^"'>\s]+)/i) || [])[1]
                        || (body.match(/(?:window\.)?location(?:\.href)?\s*=\s*["']([^"']+)["']/i) || [])[1]
                        || (body.match(/https?:\/\/(?:store\.steampowered\.com\/(?:(?:agecheck\/)?app\/\d+|curator\/\d+|(?:developer|publisher|dev|pub)\/[^/?#"'<>\s]+)|steamcommunity\.com\/(?:groups\/[^/?#"'\s]+|gid\/\d+))/i) || [])[0]
                        || '';
                    const found = ht(meta).trim();
                    if (found) taskRedirectCache.set(href, found);
                    resolve(found);
                },
                onerror: () => resolve(''),
                ontimeout: () => resolve('')
            });
        });
    }

    async function fetchTaskHtml(url) {
        if (taskSiteOf(location.href) && location.href.split('#')[0] === url) {
            return document.documentElement.outerHTML;
        }
        return await gmGet(url, 25000);
    }

    async function steamSessionId() {
        if (location.hostname === 'store.steampowered.com') return sessionId();
        const html = await gmGet('https://store.steampowered.com/?_=' + Date.now(), 20000);
        const m = html && html.match(/g_sessionID\s*=\s*["']([^"']+)["']/);
        return m ? m[1] : '';
    }

    const isTaskCrossOrigin = () => location.hostname !== 'store.steampowered.com';

    const gmSteamPost = (path, params, sid, extraHeaders) => new Promise((resolve) => {
        const fields = Object.assign({ sessionid: sid }, params || {});
        const headers = Object.assign({
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            'X-Requested-With': 'XMLHttpRequest'
        }, extraHeaders || {});
        GM_xmlhttpRequest({
            method: 'POST',
            url: 'https://store.steampowered.com' + path,
            headers: headers,
            data: new URLSearchParams(fields).toString(),
            anonymous: false,
            timeout: 20000,
            onload: (r) => {
                if (r.status < 200 || r.status >= 400) {
                    return resolve({ ok: false, reason: describeStatus(r.status) });
                }
                const text = r.responseText || '';
                if (/\/login\//.test(r.finalUrl || '')) return resolve({ ok: false, reason: '未登录 / 会话失效' });
                resolve({ ok: true, text: text });
            },
            onerror: () => resolve({ ok: false, reason: '网络/被拦截' }),
            ontimeout: () => resolve({ ok: false, reason: '超时' })
        });
    });

    const gmTaskAction = async (kind, id, sid) => {
        const map = {
            addWishlist: ['/api/addtowishlist', { appid: id }],
            removeWishlist: ['/api/removefromwishlist', { appid: id }],
            follow: ['/explore/followgame/', { appid: id, unfollow: '0' }],
            unfollow: ['/explore/followgame/', { appid: id, unfollow: '1' }],
            followCurator: ['/curators/ajaxfollow', { clanid: id, follow: '1' }],
            unfollowCurator: ['/curators/ajaxfollow', { clanid: id, follow: '0' }]
        };
        const job = map[kind];
        if (!job) return { ok: false, reason: '未知动作' };
        const res = await gmSteamPost(job[0], job[1], sid);
        if (!res.ok) return res;
        let data = null;
        try { data = JSON.parse(res.text); } catch (e) {}
        if (kind === 'addWishlist' || kind === 'removeWishlist') {
            if (!data) return { ok: false, reason: '返回网页而非数据' };
            if (data.success === false) return { ok: false, reason: '接口拒绝' };
            return { ok: true };
        }
        if (kind === 'unfollow' || kind === 'follow') {
            if (data === true || data === 'true') return { ok: true };
            if (data === false || data === 'false') return { ok: true, untouched: kind === 'unfollow' };
            return { ok: false, reason: '响应异常' };
        }
        if (kind === 'unfollowCurator' || kind === 'followCurator') {
            if (!data || typeof data !== 'object') return { ok: true };
            const raw = data.success !== undefined ? data.success : data.result;
            const code = typeof raw === 'object' && raw !== null ? Number(raw.result) : Number(raw);
            const msg = typeof data.msg === 'string' ? data.msg : '';
            if (code === 1) return { ok: true };
            if (code === 15) return { ok: false, reason: '未登录 / 会话失效', detail: msg };
            if (code === 84) return { ok: false, reason: '请求过快 84', detail: msg };
            if (Number.isFinite(code)) {
                return { ok: false, reason: (kind === 'unfollowCurator' ? '取关被拒 ' : '关注被拒 ') + code, detail: msg };
            }
            return { ok: true };
        }
        return { ok: true };
    };

    const requestAddWishlist = async (appId, sid) => {
        try {
            const form = new FormData();
            form.append('sessionid', sid);
            form.append('appid', appId);
            const res = await fetchWithTimeout('https://store.steampowered.com/api/addtowishlist', {
                method: 'POST', body: form, credentials: 'include'
            }, 20000);
            if (!res.ok) return { ok: false, reason: describeStatus(res.status) };
            const data = await res.json().catch(() => null);
            if (!data) return { ok: false, reason: res.redirected ? '被重定向（会话待续期）' : '返回网页而非数据' };
            if (data.success === false) return { ok: false, reason: '接口拒绝' };
            return { ok: true };
        } catch (e) {
            return { ok: false, reason: describeError(e) };
        }
    };

    const requestFollowStore = async (appId, sid) => {
        try {
            const res = await fetchWithTimeout('https://store.steampowered.com/explore/followgame/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
                body: new URLSearchParams({ sessionid: sid, appid: appId, unfollow: '0' }).toString(),
                credentials: 'include'
            }, 20000);
            if (!res.ok) return { ok: false, reason: describeStatus(res.status) };
            const data = await res.json().catch(() => null);
            if (data === true || data === 'true' || data === false || data === 'false') return { ok: true };
            return { ok: false, reason: '响应异常' };
        } catch (e) {
            return { ok: false, reason: describeError(e) };
        }
    };

    const requestFollowCurator = async (clanId, sid) => {
        try {
            const res = await fetchWithTimeout('https://store.steampowered.com/curators/ajaxfollow', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: new URLSearchParams({ sessionid: sid, clanid: clanId, follow: '1' }).toString(),
                credentials: 'include'
            }, 20000);
            const data = await res.json().catch(() => null);
            if (!data || typeof data !== 'object') return { ok: !!res.ok, reason: res.ok ? '' : describeStatus(res.status) };
            const raw = data.success !== undefined ? data.success : data.result;
            const code = typeof raw === 'object' && raw !== null ? Number(raw.result) : Number(raw);
            if (code === 1) return { ok: true };
            if (code === 15) return { ok: false, reason: '未登录 / 会话失效' };
            if (code === 84) return { ok: false, reason: '请求过快 84' };
            return { ok: !!res.ok, reason: res.ok ? '' : '关注被拒 ' + code };
        } catch (e) {
            return { ok: false, reason: describeError(e) };
        }
    };

    const parseJoinForm = (html) => {
        const m = html.match(/<form[^>]*id=["']join_group_form["'][^>]*>([\s\S]*?)<\/form>/i);
        if (!m) return null;
        const action = (html.slice(0, m.index).match(/<form[^>]*id=["']join_group_form["'][^>]*>/i) || [''])[0]
            .match(/action=["']([^"']+)["']/i);
        const fields = {};
        const re = /<input[^>]*>/gi;
        let x;
        while ((x = re.exec(m[1]))) {
            const n = x[0].match(/name=["']([^"']+)["']/i);
            const v = x[0].match(/value=["']([^"']*)["']/i);
            if (n) fields[n[1]] = v ? ht(v[1]) : '';
        }
        return { action: action ? action[1] : '', fields: fields };
    };

    const requestJoinGroup = async (groupId, sid) => {
        const base = /^\d{10,20}$/.test(groupId)
            ? 'https://steamcommunity.com/gid/' + groupId + '/'
            : 'https://steamcommunity.com/groups/' + encodeURIComponent(groupId) + '/';
        const html = await gmGet(base + '?_=' + Date.now(), 20000);
        const form = html ? parseJoinForm(html) : null;
        const fields = form ? Object.assign({}, form.fields) : {};
        const hasSid = ['sessionid', 'sessionID', 'sessionId'].some((k) => fields[k] != null);
        if (!hasSid && sid) fields.sessionID = sid;
        if (!fields.action) fields.action = 'join';
        return new Promise((resolve) => {
            GM_xmlhttpRequest({
                method: 'POST',
                url: /^https?:\/\//i.test(form && form.action) ? form.action : base,
                headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
                data: new URLSearchParams(fields).toString(),
                anonymous: false,
                timeout: 20000,
                onload: (res) => resolve(res.status >= 200 && res.status < 400
                    ? { ok: true }
                    : { ok: false, reason: describeStatus(res.status) }),
                onerror: () => resolve({ ok: false, reason: '网络/被拦截' }),
                ontimeout: () => resolve({ ok: false, reason: '超时' })
            });
        });
    };

    // --- Steam 愿望单类别归类（/um/Wishlist/ 原生 protobuf 接口，免 Web API Key） ---
    function readWishCatEnabled() {
        let raw = null;
        try {
            if (typeof GM_getValue === 'function') raw = GM_getValue(WISH_CAT_ON_KEY, null);
        } catch (e) {}
        if (raw === null || raw === undefined) {
            try { raw = localStorage.getItem(WISH_CAT_ON_KEY); } catch (e) {}
        }
        return raw === true || raw === '1' || raw === 'true';
    }

    function writeWishCatEnabled(on) {
        const v = on ? '1' : '0';
        try { if (typeof GM_setValue === 'function') GM_setValue(WISH_CAT_ON_KEY, v); } catch (e) {}
        try { localStorage.setItem(WISH_CAT_ON_KEY, v); } catch (e) {}
        return !!on;
    }

    function readWishCat() {
        let raw = null;
        try {
            if (typeof GM_getValue === 'function') raw = GM_getValue(WISH_CAT_KEY, null);
        } catch (e) {}
        if (raw === null || raw === undefined) {
            try { raw = localStorage.getItem(WISH_CAT_KEY); } catch (e) {}
        }
        if (raw === null || raw === undefined || !String(raw).trim()) return DEFAULT_WISH_CAT;
        return String(raw).trim();
    }

    function writeWishCat(name) {
        const v = String(name == null ? '' : name).trim() || DEFAULT_WISH_CAT;
        try { if (typeof GM_setValue === 'function') GM_setValue(WISH_CAT_KEY, v); } catch (e) {}
        try { localStorage.setItem(WISH_CAT_KEY, v); } catch (e) {}
        return v;
    }

    const PB_TE = typeof TextEncoder === 'function' ? new TextEncoder() : null;
    const PB_TD = typeof TextDecoder === 'function' ? new TextDecoder() : null;

    function pbVint(v) {
        let n = BigInt(v);
        const o = [];
        while (n > 0x7fn) { o.push(Number((n & 0x7fn) | 0x80n)); n >>= 7n; }
        o.push(Number(n));
        return o;
    }

    const pbTag = (f, w) => pbVint((BigInt(f) << 3n) | BigInt(w));
    const pbLd = (f, bytes) => pbTag(f, 2).concat(pbVint(bytes.length), Array.from(bytes));
    const pbUv = (f, v) => pbTag(f, 0).concat(pbVint(v));

    function pbReadVint(buf, i) {
        let r = 0n;
        let s = 0n;
        while (i < buf.length) {
            const b = buf[i++];
            r |= BigInt(b & 0x7f) << s;
            s += 7n;
            if (!(b & 0x80)) return [r, i];
        }
        throw new Error('protobuf varint 截断');
    }

    function pbDecodeCategory(buf) {
        const c = { id: '0', name: '', count: 0 };
        let i = 0;
        while (i < buf.length) {
            let k, v;
            [k, i] = pbReadVint(buf, i);
            const f = Number(k >> 3n);
            const w = Number(k & 7n);
            if (w === 0) {
                [v, i] = pbReadVint(buf, i);
                if (f === 1) c.id = v.toString();
                if (f === 3) c.count = Number(v);
            } else if (w === 2) {
                let len;
                [len, i] = pbReadVint(buf, i);
                len = Number(len);
                const sub = buf.slice(i, i + len);
                i += len;
                if (f === 2) c.name = PB_TD ? PB_TD.decode(sub) : '';
            } else if (w === 5) i += 4;
            else if (w === 1) i += 8;
            else break;
        }
        return c;
    }

    function pbDecodeCategories(buf) {
        const out = [];
        let i = 0;
        while (i < buf.length) {
            let k;
            [k, i] = pbReadVint(buf, i);
            const f = Number(k >> 3n);
            const w = Number(k & 7n);
            if (w === 2) {
                let len;
                [len, i] = pbReadVint(buf, i);
                len = Number(len);
                const sub = buf.slice(i, i + len);
                i += len;
                if (f === 1) out.push(pbDecodeCategory(sub));
            } else if (w === 0) {
                [, i] = pbReadVint(buf, i);
            } else if (w === 5) i += 4;
            else if (w === 1) i += 8;
            else break;
        }
        return out;
    }

    function steamUmRequest(path, method, bodyBytes) {
        const url = 'https://store.steampowered.com' + path;
        if (!isTaskCrossOrigin()) {
            const opt = {
                method: method,
                credentials: 'same-origin',
                headers: method === 'POST'
                    ? { 'Content-Type': 'application/octet-stream', Accept: 'application/octet-stream' }
                    : { Accept: 'application/octet-stream' }
            };
            if (method === 'POST' && bodyBytes) opt.body = new Uint8Array(bodyBytes);
            return fetchWithTimeout(url, opt, 20000).then(async (res) => ({
                ok: res.ok,
                status: res.status,
                eresult: parseInt(res.headers.get('x-eresult') || '0', 10) || 0,
                bytes: new Uint8Array(await res.arrayBuffer())
            })).catch((e) => ({ ok: false, status: 0, eresult: 0, reason: describeError(e) }));
        }
        return new Promise((resolve) => {
            const headers = method === 'POST'
                ? {
                    'Content-Type': 'application/octet-stream',
                    Accept: 'application/octet-stream',
                    Origin: 'https://store.steampowered.com',
                    Referer: 'https://store.steampowered.com/wishlist/'
                }
                : {
                    Accept: 'application/octet-stream',
                    Referer: 'https://store.steampowered.com/wishlist/'
                };
            const data = (method === 'POST' && bodyBytes)
                ? (typeof Blob === 'function'
                    ? new Blob([new Uint8Array(bodyBytes)], { type: 'application/octet-stream' })
                    : new Uint8Array(bodyBytes))
                : undefined;
            GM_xmlhttpRequest({
                method: method,
                url: url,
                headers: headers,
                data: data,
                responseType: 'arraybuffer',
                anonymous: false,
                timeout: 20000,
                onload: (res) => {
                    const er = parseInt(((res.responseHeaders || '').match(/^x-eresult:\s*(\d+)/im) || [])[1] || '0', 10) || 0;
                    const buf = res.response instanceof ArrayBuffer ? new Uint8Array(res.response) : new Uint8Array(0);
                    resolve({ ok: res.status >= 200 && res.status < 300, status: res.status, eresult: er, bytes: buf });
                },
                onerror: () => resolve({ ok: false, status: 0, eresult: 0, reason: '网络/被拦截' }),
                ontimeout: () => resolve({ ok: false, status: 0, eresult: 0, reason: '超时' })
            });
        });
    }

    async function assignWishlistCategory(appIds, categoryName) {
        const name = String(categoryName == null ? readWishCat() : categoryName).trim();
        if (!name) return { ok: true, skipped: true };
        const nums = uniq((appIds || []).map((x) => String(x)).filter((x) => /^\d+$/.test(x))).map(Number);
        if (!nums.length) return { ok: true, skipped: true };

        const catRes = await steamUmRequest('/um/Wishlist/GetWishlistCategories/?input_protobuf_encoded=', 'GET');
        if (catRes.status === 401) return { ok: false, reason: '未登录 Steam（401）' };
        if (!catRes.ok) return { ok: false, reason: catRes.reason || ('读取愿望单类别失败 ' + describeStatus(catRes.status)) };

        let cats = [];
        try { cats = pbDecodeCategories(catRes.bytes || new Uint8Array(0)); } catch (e) {}
        const existing = cats.find((c) => String(c.name || '').trim() === name);
        const catId = existing && existing.id && existing.id !== '0' ? existing.id : '';
        const created = !catId;

        // appids 必须 unpacked 逐条写入 field 1（packed 会触发 EResult 8）
        const body = [];
        nums.forEach((id) => { pbUv(1, id).forEach((b) => body.push(b)); });
        if (catId) {
            pbUv(2, catId).forEach((b) => body.push(b));
        } else {
            const nameBytes = PB_TE ? PB_TE.encode(name) : [];
            pbLd(3, nameBytes).forEach((b) => body.push(b));
        }

        const setRes = await steamUmRequest('/um/Wishlist/SetWishlistItemCategoryBulk/', 'POST', body);
        if (setRes.status === 401) return { ok: false, reason: '未登录 Steam（401）' };
        if (!setRes.ok) return { ok: false, reason: setRes.reason || describeStatus(setRes.status) };
        if (setRes.eresult && setRes.eresult !== 1) {
            return { ok: false, reason: 'Steam 归类接口返回 EResult ' + setRes.eresult };
        }
        return { ok: true, created: created, name: name, count: nums.length };
    }

    // --- ASF IPC 与 Demo 入库 / 移出库 ---
    const ASF_DEFAULT_CFG = { url: '', password: '', bot: '' };

    function readAsfCfg() {
        let raw = '';
        try {
            if (typeof GM_getValue === 'function') raw = String(GM_getValue(ASF_CFG_KEY, '') || '');
        } catch (e) {}
        if (!raw) {
            try { raw = localStorage.getItem(ASF_CFG_KEY) || ''; } catch (e) {}
        }
        if (!raw) return Object.assign({}, ASF_DEFAULT_CFG);
        try {
            const j = typeof raw === 'string' ? JSON.parse(raw) : raw;
            return {
                url: String(j && j.url || '').trim(),
                password: String(j && j.password || ''),
                bot: String(j && j.bot || '').trim()
            };
        } catch (e) {
            return Object.assign({}, ASF_DEFAULT_CFG);
        }
    }

    function writeAsfCfg(cfg) {
        const clean = {
            url: String(cfg && cfg.url || '').trim(),
            password: String(cfg && cfg.password || ''),
            bot: String(cfg && cfg.bot || '').trim()
        };
        const raw = JSON.stringify(clean);
        try { if (typeof GM_setValue === 'function') GM_setValue(ASF_CFG_KEY, raw); } catch (e) {}
        try { localStorage.setItem(ASF_CFG_KEY, raw); } catch (e) {}
        return clean;
    }

    function asfConfigured(cfg) {
        const c = cfg || readAsfCfg();
        return !!String(c.url || '').trim();
    }

    function asfEndpoint(rawUrl) {
        let u = String(rawUrl || '').trim();
        if (!u) return '';
        if (!/^https?:\/\//i.test(u)) u = 'http://' + u;
        try {
            const parsed = new URL(u);
            if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
            const base = parsed.origin + parsed.pathname.replace(/\/+$/, '');
            if (/\/Api\/Command$/i.test(base)) return base;
            return base + '/Api/Command';
        } catch (e) {
            return '';
        }
    }

    function asfBotName(cfg) {
        const b = String((cfg || readAsfCfg()).bot || '').trim();
        return b && !/\s/.test(b) ? b : 'ASF';
    }

    function asfCommand(cmd, overrideCfg) {
        const cfg = overrideCfg || readAsfCfg();
        const endpoint = asfEndpoint(cfg.url);
        if (!endpoint) return Promise.resolve({ ok: false, reason: 'ASF IPC 地址无效或未配置' });
        const headers = {
            accept: 'application/json',
            'Content-Type': 'application/json'
        };
        if (cfg.password) headers.Authentication = cfg.password;
        return new Promise((resolve) => {
            GM_xmlhttpRequest({
                method: 'POST',
                url: endpoint,
                headers: headers,
                data: JSON.stringify({ Command: cmd }),
                timeout: 15000,
                onload: (res) => {
                    if (res.status === 401 || res.status === 403) {
                        return resolve({ ok: false, reason: 'ASF IPC 密码错误 (' + res.status + ')' });
                    }
                    if (res.status < 200 || res.status >= 300) {
                        return resolve({ ok: false, reason: 'ASF HTTP ' + res.status });
                    }
                    let data = null;
                    try { data = JSON.parse(res.responseText || ''); } catch (e) {}
                    if (!data || typeof data !== 'object') {
                        return resolve({ ok: false, reason: 'ASF 返回非 JSON 响应' });
                    }
                    const reply = String(data.Result || '').trim();
                    if (data.Success !== true) {
                        return resolve({ ok: false, reason: data.Message || reply || 'ASF 命令执行失败', reply: reply });
                    }
                    resolve({ ok: true, reply: reply });
                },
                onerror: () => resolve({ ok: false, reason: '无法连接 ASF IPC（请确认 ASF 已启动且地址可访问）' }),
                ontimeout: () => resolve({ ok: false, reason: '连接 ASF IPC 超时' })
            });
        });
    }

    function asfReplyError(reply) {
        return /(?:\b(?:failed|failure|unsuccessful|not\s+(?:connected|playing|found)|access\s+denied)\b|失败|失敗|未连接|找不到|неудач|ошибк)/i.test(String(reply || ''));
    }

    function asfSelectBotLines(reply, bot) {
        const lines = String(reply || '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
        if (!bot || /^ASF$/i.test(bot)) return lines;
        const tag = '<' + bot.toLowerCase() + '>';
        const matched = lines.filter((l) => l.toLowerCase().indexOf(tag) >= 0);
        return matched.length ? matched : lines;
    }

    async function asfOwns(appId, cfg) {
        const bot = asfBotName(cfg);
        const res = await asfCommand('owns ' + bot + ' app/' + appId, cfg);
        if (!res.ok) return { ok: false, owned: null, reason: res.reason };
        const text = asfSelectBotLines(res.reply, bot).join('\n');
        if (!text) return { ok: false, owned: null };
        if (/(?:not\s+owned|don't\s+own|do\s+not\s+own|尚未拥有|尚未擁有|未拥有|未擁有|ещё\s+нет|не\s+владеет)/i.test(text)) {
            return { ok: true, owned: false, reply: text };
        }
        if (/(?:already\s+owned|\bowned\b|已拥有|已擁有|拥有|擁有|уже\s+есть)/i.test(text)) {
            return { ok: true, owned: true, reply: text };
        }
        return { ok: false, owned: null, reply: text };
    }

    async function asfAddLicense(appId, cfg) {
        const bot = asfBotName(cfg);
        const res = await asfCommand('addlicense ' + bot + ' app/' + appId, cfg);
        if (!res.ok) return res;
        const reply = res.reply || '';
        const lines = asfSelectBotLines(reply, bot);
        const scope = lines.join('\n') || reply;
        const already = /AlreadyPurchased/i.test(scope);
        const lineOk = (l) => /AlreadyPurchased/i.test(l)
            || (/\b(?:OK|Success)\b|成功|Успех/i.test(l) && !/\b(?:Fail|Invalid|NoDetail)\b|失败|失敗/i.test(l));
        const ok = already || (lines.length ? lines.some(lineOk) : lineOk(scope));
        const pkgMatch = scope.match(/(?:\bsub\/|Packages?\s*:\s*\[?|包\s*[:：]\s*\[?|订阅\s*[:：]\s*\[?|訂閱\s*[:：]\s*\[?)(\d+)/i);
        return {
            ok: ok,
            already: already,
            subid: pkgMatch ? pkgMatch[1] : '',
            reply: scope,
            reason: ok ? '' : (scope.slice(0, 120) || 'ASF 添加许可失败')
        };
    }

    async function asfRemoveLicense(appId, cfg) {
        const bot = asfBotName(cfg);
        const res = await asfCommand('rmlicense ' + bot + ' app/' + appId, cfg);
        if (!res.ok) return res;
        const reply = res.reply || '';
        const lines = asfSelectBotLines(reply, bot);
        const scope = lines.join('\n') || reply;
        if (/(?:unknown\s+command|not\s+recognized|未知命令|未知指令|无法识别|无效命令|無效命令|неизвестная\s+команда)/i.test(scope)) {
            return { ok: false, unsupported: true, reason: 'ASF 版本不支持 rmlicense 命令' };
        }
        const notOwned = /\bNotOwned\b|尚未拥有|未拥有|尚未擁有|未擁有/i.test(scope);
        const lineOk = (l) => /\bNotOwned\b|尚未拥有|未拥有|尚未擁有|未擁有/i.test(l)
            || (/\b(?:OK|Success)\b|成功|Успех/i.test(l) && !/\b(?:Fail|Invalid|NoDetail|AccessDenied)\b|失败|失敗/i.test(l));
        const ok = notOwned || (lines.length ? lines.some(lineOk) : lineOk(scope));
        return {
            ok: ok,
            alreadyRemoved: notOwned,
            method: 'asf',
            reply: scope,
            reason: ok ? '' : (scope.slice(0, 120) || 'ASF 移除许可失败')
        };
    }

    async function asfPlayApps(appIds, cfg) {
        const ids = uniq((appIds || []).map(String).filter((x) => /^\d+$/.test(x)));
        if (!ids.length) return { ok: false, reason: '无有效 AppID' };
        const bot = asfBotName(cfg);
        const res = await asfCommand('play ' + bot + ' ' + ids.join(','), cfg);
        if (!res.ok) return res;
        const reply = res.reply || '';
        const ok = (/正在运行|正在掛|Playing|Играет/i.test(reply) || !asfReplyError(reply));
        return { ok: ok, reply: reply, reason: ok ? '' : (reply.slice(0, 120) || 'ASF 启动挂机失败') };
    }

    async function asfResumeBot(bot, cfg) {
        const b = String(bot || asfBotName(cfg)).trim() || 'ASF';
        const res = await asfCommand('resume ' + b, cfg);
        if (!res.ok) return res;
        const reply = res.reply || '';
        const ok = (/已经恢复|已恢复|已經繼續|已繼續|resumed|возобновл/i.test(reply) || !asfReplyError(reply));
        return { ok: ok, reply: reply, reason: ok ? '' : (reply.slice(0, 120) || 'ASF 停止挂机失败') };
    }

    function readAsfIdle() {
        let raw = '';
        try {
            if (typeof GM_getValue === 'function') raw = String(GM_getValue(ASF_IDLE_KEY, '') || '');
        } catch (e) {}
        if (!raw) {
            try { raw = localStorage.getItem(ASF_IDLE_KEY) || ''; } catch (e) {}
        }
        if (!raw) return null;
        try {
            const j = typeof raw === 'string' ? JSON.parse(raw) : raw;
            if (!j || !Array.isArray(j.items) || !j.items.length) return null;
            return j;
        } catch (e) {
            return null;
        }
    }

    function writeAsfIdle(idle) {
        const raw = idle ? JSON.stringify(idle) : '';
        try { if (typeof GM_setValue === 'function') GM_setValue(ASF_IDLE_KEY, raw); } catch (e) {}
        try {
            if (raw) localStorage.setItem(ASF_IDLE_KEY, raw);
            else localStorage.removeItem(ASF_IDLE_KEY);
        } catch (e) {}
    }

    function formatCountdown(ms) {
        const sec = Math.max(0, Math.ceil(ms / 1000));
        const h = Math.floor(sec / 3600);
        const m = Math.floor((sec % 3600) / 60);
        const s = sec % 60;
        const pad = (n) => String(n).padStart(2, '0');
        return h > 0 ? (h + ':' + pad(m) + ':' + pad(s)) : (pad(m) + ':' + pad(s));
    }

    function notifyUser(title, text) {
        try {
            if (typeof GM_notification === 'function') {
                GM_notification({ title: title, text: text, timeout: 10000 });
            }
        } catch (e) {}
    }

    async function fetchStorePageHtml(url) {
        if (isTaskCrossOrigin()) return await gmGet(url, 20000);
        try {
            const res = await fetchWithTimeout(url, { credentials: 'include' }, 20000);
            return res.ok ? await res.text() : '';
        } catch (e) {
            return '';
        }
    }

    // 解析 Demo 真实 AppID（若任务链接指向主游戏页，自动定位其 Demo AppID）、名称与免费 subid
    async function resolveDemoInfo(appId, isDemoHint) {
        const id = String(appId || '');
        const out = { appId: id, subid: '', name: '', owned: false };
        if (!/^\d+$/.test(id)) return out;
        const html = await fetchStorePageHtml('https://store.steampowered.com/app/' + id + '/?l=english');
        if (!html) return out;
        if (isDemoHint) {
            const btnArea = html.match(/class="[^"]*demo_above_purchase[^"]*"[\s\S]{0,1200}/i)
                || html.match(/id="demoGameBtn"[\s\S]{0,600}/i);
            const dm = (btnArea && btnArea[0].match(/steam:\/\/install\/(\d+)/i))
                || html.match(new RegExp('"(\\d+)"\\s*:\\s*\\{[^}]{0,600}"demo_for_app"\\s*:\\s*"' + id + '"', 'i'));
            if (dm && dm[1]) out.appId = dm[1];
        }

        // 若从主游戏页解析出了独立的 Demo AppID，再读 Demo 商店页以准确获取其免费包 ID 与入库状态
        let targetHtml = html;
        if (out.appId !== id) {
            const demoHtml = await fetchStorePageHtml('https://store.steampowered.com/app/' + out.appId + '/?l=english');
            if (demoHtml) targetHtml = demoHtml;
        }

        const subM = targetHtml.match(/AddFreeLicense\(\s*(\d+)/)
            || (out.appId === id && targetHtml.match(/name="subid"\s+value="(\d+)"/i));
        if (subM) out.subid = subM[1];

        const modalName = html.match(new RegExp("ShowGotSteamModal\\(\\s*'steam:\\/\\/install\\/" + out.appId + "'\\s*,\\s*(?:&quot;|\")([^\"&]+)", 'i'))
            || targetHtml.match(new RegExp("ShowGotSteamModal\\(\\s*'steam:\\/\\/install\\/" + out.appId + "'\\s*,\\s*(?:&quot;|\")([^\"&]+)", 'i'));
        const jsonName = targetHtml.match(new RegExp('"' + out.appId + '"\\s*:\\s*\\{[^}]{0,200}"name"\\s*:\\s*"([^"]+)"', 'i'));
        const titleName = targetHtml.match(/<title>([\s\S]*?)\s+on\s+Steam<\/title>/i);
        const rawName = (modalName && modalName[1]) || (jsonName && jsonName[1]) || (titleName && titleName[1]) || '';
        out.name = ht(rawName.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))).trim();
        out.owned = targetHtml.indexOf('ds_owned_flag ds_flag') >= 0
            || targetHtml.indexOf('class="already_in_library"') >= 0
            || /"owned"\s*:\s*true\b/i.test(targetHtml);
        return out;
    }

    async function requestAddFreeLicenseWeb(subid, sid) {
        const path = '/freelicense/addfreelicense/' + encodeURIComponent(subid);
        if (isTaskCrossOrigin()) {
            const r = await gmSteamPost(path, { ajax: 'true' }, sid);
            if (!r.ok) return r;
            if (/id=["']error_box["']/i.test(r.text || '')) return { ok: false, reason: '商店拒绝添加免费许可' };
            return { ok: true };
        }
        try {
            const res = await fetchWithTimeout('https://store.steampowered.com' + path, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: new URLSearchParams({ ajax: 'true', sessionid: sid }).toString(),
                credentials: 'include'
            }, 20000);
            if (!res.ok) return { ok: false, reason: describeStatus(res.status) };
            const text = await res.text();
            if (/id=["']error_box["']/i.test(text)) return { ok: false, reason: '商店拒绝添加免费许可' };
            return { ok: true };
        } catch (e) {
            return { ok: false, reason: describeError(e) };
        }
    }

    async function isDemoStillInLibrary(t, userState, licCtx) {
        if (!t || t.removed) return false;
        const idNum = Number(t.id);
        if (userState && userState.owned && userState.owned.has(idNum)) return true;
        if (t.subid && userState && userState.packages && userState.packages.has(Number(t.subid))) return true;

        if (asfConfigured()) {
            const ownsRes = await asfOwns(t.id);
            if (ownsRes.ok && ownsRes.owned !== null) return ownsRes.owned;
        }

        const ctx = licCtx || {};
        if (!ctx.loaded) {
            ctx.loaded = true;
            const html = await fetchStorePageHtml('https://store.steampowered.com/account/licenses/?_=' + Date.now());
            ctx.parsed = html ? parseFreeLicensesHtml(html) : null;
        }
        if (ctx.parsed && ctx.parsed.loggedIn) {
            const names = await collectDemoNames(t);
            return !!matchFreeLicenseEntry(ctx.parsed.entries, t, names);
        }
        return true;
    }

    async function addDemoToLibrary(t, st, sid, extraOwned) {
        const us = st && st.us;
        const alreadyOwned = !!extraOwned
            || !!(us && us.owned && us.owned.has(Number(t.id)))
            || !!(t.subid && us && us.packages && us.packages.has(Number(t.subid)));
        if (alreadyOwned) return { ok: true, already: true, method: 'owned' };

        if (asfConfigured()) {
            const ownsRes = await asfOwns(t.id);
            if (ownsRes.ok && ownsRes.owned === true) {
                return { ok: true, already: true, method: 'asf-owns' };
            }
            const beforePkgs = us && us.packages ? new Set(us.packages) : null;
            const asfRes = await asfAddLicense(t.id);
            if (asfRes.ok) {
                if (asfRes.subid) t.subid = asfRes.subid;
                else if (beforePkgs && !asfRes.already) {
                    const afterUs = isTaskCrossOrigin() ? await gmUserState() : await requestUserState();
                    if (afterUs && afterUs.packages) {
                        for (const pkg of afterUs.packages) {
                            if (!beforePkgs.has(pkg)) { t.subid = String(pkg); break; }
                        }
                    }
                }
                return { ok: true, already: !!asfRes.already, method: 'asf' };
            }
            if (!t.subid) return { ok: false, reason: asfRes.reason || 'ASF 入库失败' };
        }

        if (t.subid && sid) {
            const webRes = await requestAddFreeLicenseWeb(t.subid, sid);
            if (webRes.ok) return { ok: true, already: false, method: 'web' };
            return { ok: false, reason: webRes.reason || '网页入库失败' };
        }
        return { ok: false, reason: asfConfigured() ? '未能通过 ASF 或商店页入库' : '请先配置 ASF IPC（Steam Demo 需通过 ASF 按 AppID 入库）' };
    }

    function normLicenseTitle(s) {
        return ht(String(s || ''))
            .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
            .replace(/\\(['"])/g, '$1')
            .toLowerCase()
            .replace(/[™®©:'"’`\-_.,!?()\[\]（）【】]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function stripDemoSuffix(norm) {
        return String(norm || '')
            .replace(/\s+(?:demo|playtest|prologue|free|trial|试玩版|试玩|体验版|序章|体験版|체험판)$/i, '')
            .trim();
    }

    function parseFreeLicensesHtml(html) {
        const text = String(html || '');
        const sidM = text.match(/g_sessionID\s*=\s*["']([^"']+)["']/);
        const loggedIn = !!(sidM || /account_table/i.test(text))
            && !/id=["']login_form["']|action=["']https?:\/\/store\.steampowered\.com\/login/i.test(text);
        const entries = [];
        const byPkg = new Map();
        const addEntry = (pkg, rawName) => {
            if (!/^\d+$/.test(String(pkg || ''))) return;
            const id = String(pkg);
            let e = byPkg.get(id);
            if (!e) {
                e = { pkg: id, names: [], norms: [] };
                byPkg.set(id, e);
                entries.push(e);
            }
            let cleaned = String(rawName || '').trim();
            try { if (/%[0-9a-fA-F]{2}/.test(cleaned)) cleaned = decodeURIComponent(cleaned); } catch (err) {}
            const n = normLicenseTitle(cleaned);
            if (cleaned && e.names.indexOf(cleaned) < 0) e.names.push(cleaned);
            if (n && e.norms.indexOf(n) < 0) e.norms.push(n);
        };

        if (typeof DOMParser === 'function' && text) {
            try {
                const doc = new DOMParser().parseFromString(text, 'text/html');
                doc.querySelectorAll('a[href*="RemoveFreeLicense"]').forEach((a) => {
                    const href = a.getAttribute('href') || '';
                    const pm = href.match(/RemoveFreeLicense\(\s*(\d+)\s*(?:,\s*(['"])((?:\\.|(?!\2)[\s\S])*)\2)?/i);
                    if (!pm) return;
                    if (pm[3]) addEntry(pm[1], pm[3]);
                    const td = a.closest('td');
                    if (td) {
                        const clone = td.cloneNode(true);
                        clone.querySelectorAll('.free_license_remove_link').forEach((el) => el.remove());
                        addEntry(pm[1], clone.textContent || '');
                    } else {
                        addEntry(pm[1], '');
                    }
                });
            } catch (e) {}
        }

        const re = /RemoveFreeLicense\(\s*(\d+)\s*,\s*(?:&#0*39;|&#x0*27;|&apos;|&quot;|%27|'|")([\s\S]*?)(?:&#0*39;|&#x0*27;|&apos;|&quot;|%27|'|")\s*\)/gi;
        let m;
        while ((m = re.exec(text)) !== null) {
            addEntry(m[1], m[2]);
        }
        return { loggedIn: loggedIn, sid: sidM ? sidM[1] : '', entries: entries };
    }

    async function collectDemoNames(t) {
        const names = [];
        const push = (v) => {
            const s = String(v || '').trim();
            if (s && names.indexOf(s) < 0) names.push(s);
        };
        push(t.name);
        const info = await resolveDemoInfo(t.id, false);
        if (info.name) {
            if (!t.name) t.name = info.name;
            push(info.name);
        }
        for (const lang of ['&l=english', '']) {
            const raw = await fetchStorePageHtml('https://store.steampowered.com/api/appdetails?appids=' + t.id + lang);
            try {
                const j = JSON.parse(raw || '{}');
                const n = j && j[t.id] && j[t.id].data && j[t.id].data.name;
                if (n) {
                    if (!t.name) t.name = String(n).trim();
                    push(n);
                }
            } catch (e) {}
        }
        return names;
    }

    function matchFreeLicenseEntry(entries, t, candidateNames) {
        if (!Array.isArray(entries) || !entries.length) return null;
        if (t.subid && /^\d+$/.test(String(t.subid))) {
            const byId = entries.find((e) => e.pkg === String(t.subid));
            if (byId) return byId;
        }
        const targets = uniq((candidateNames || []).map(normLicenseTitle).filter(Boolean));
        if (!targets.length) return null;
        const bases = uniq(targets.map(stripDemoSuffix).filter(Boolean));

        for (const tn of targets) {
            const exact = entries.find((e) => e.norms.some((n) => n === tn));
            if (exact) return exact;
        }
        for (const tn of targets) {
            const withDemo = entries.find((e) => e.norms.some((n) => n === tn + ' demo' || n + ' demo' === tn));
            if (withDemo) return withDemo;
        }
        for (const b of bases) {
            const baseDemo = entries.find((e) => e.norms.some((n) => stripDemoSuffix(n) === b && n !== b));
            if (baseDemo) return baseDemo;
        }
        for (const b of bases) {
            const fuzzy = entries.find((e) => e.norms.some((n) => n === b || n.indexOf(b) >= 0));
            if (fuzzy) return fuzzy;
        }
        return null;
    }

    async function postRemoveFreeLicenseWeb(pkgId, sid) {
        const extraHeaders = {
            Origin: 'https://store.steampowered.com',
            Referer: 'https://store.steampowered.com/account/licenses/'
        };
        if (isTaskCrossOrigin()) {
            const r = await gmSteamPost('/account/removelicense', { packageid: pkgId }, sid, extraHeaders);
            if (!r.ok) return r;
            let data = null;
            try { data = JSON.parse(r.text); } catch (e) {}
            const ok = (data && (data.success === 1 || data.success === true || data.success === '1'))
                || (Array.isArray(data) && data.length === 0);
            if (ok) return { ok: true, subid: pkgId };
            return { ok: false, reason: '移除被拒（代码 ' + (data && data.success != null ? data.success : '未知') + '）' };
        }
        try {
            const res = await fetchWithTimeout('https://store.steampowered.com/account/removelicense', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: new URLSearchParams({ sessionid: sid, packageid: pkgId }).toString(),
                credentials: 'include'
            }, 20000);
            if (!res.ok) return { ok: false, reason: describeStatus(res.status) };
            const data = await res.json().catch(() => null);
            const ok = (data && (data.success === 1 || data.success === true || data.success === '1'))
                || (Array.isArray(data) && data.length === 0);
            if (ok) return { ok: true, subid: pkgId };
            return { ok: false, reason: '移除被拒（代码 ' + (data && data.success != null ? data.success : '未知') + '）' };
        } catch (e) {
            return { ok: false, reason: describeError(e) };
        }
    }

    async function removeDemoFromLibrary(t, sid) {
        let asfErr = '';
        let asfSaidNotOwned = false;
        if (asfConfigured()) {
            const asfRm = await asfRemoveLicense(t.id);
            if (asfRm.ok && !asfRm.alreadyRemoved) {
                return { ok: true, method: 'asf', alreadyRemoved: false, reply: asfRm.reply || '' };
            }
            if (asfRm.ok && asfRm.alreadyRemoved) {
                asfSaidNotOwned = true;
            } else if (!asfRm.unsupported) {
                asfErr = asfRm.reason || '';
            }
        }

        const licHtml = await fetchStorePageHtml('https://store.steampowered.com/account/licenses/?_=' + Date.now());
        if (!licHtml) {
            if (asfSaidNotOwned) return { ok: true, method: 'asf', alreadyRemoved: true };
            return { ok: false, reason: asfErr ? ('ASF：' + asfErr + '；且无法读取 Steam 账户许可页') : '无法读取 Steam 账户许可页' };
        }
        const parsed = parseFreeLicensesHtml(licHtml);
        if (!parsed.loggedIn) {
            if (asfSaidNotOwned) return { ok: true, method: 'asf', alreadyRemoved: true };
            return { ok: false, reason: '未登录 Steam 商店，无法读取账户许可页' };
        }
        const licSid = parsed.sid || sid;
        if (!licSid) {
            if (asfSaidNotOwned) return { ok: true, method: 'asf', alreadyRemoved: true };
            return { ok: false, reason: '未获取到有效的 Steam 会话 ID' };
        }

        const names = await collectDemoNames(t);
        const match = matchFreeLicenseEntry(parsed.entries, t, names);
        if (!match) {
            if (asfSaidNotOwned) return { ok: true, method: 'asf', alreadyRemoved: true };
            return {
                ok: false,
                reason: (asfErr ? 'ASF：' + asfErr + '；' : '') + '未在账户许可页找到可移除的免费包（可能已移出库，或请前往账户许可页手动移除）'
            };
        }
        const pkgId = match.pkg;
        t.subid = pkgId;

        const postRes = await postRemoveFreeLicenseWeb(pkgId, licSid);
        if (!postRes.ok) return postRes;

        // 复核许可页，确认该免费包确实已被移除
        const afterHtml = await fetchStorePageHtml('https://store.steampowered.com/account/licenses/?_=' + Date.now());
        if (afterHtml) {
            const afterParsed = parseFreeLicensesHtml(afterHtml);
            if (afterParsed.loggedIn && afterParsed.entries.some((e) => e.pkg === pkgId)) {
                return {
                    ok: false,
                    reason: '提交移除后账户许可页仍存在 Package ' + pkgId + '，移除未生效（可能受限或请前往账户许可页手动移除）'
                };
            }
        }
        return { ok: true, subid: pkgId, method: 'web', verified: true };
    }

    // --- 运行时状态 ---
    const state = {
        open: false,
        busy: false,
        owner: '',
        stop: false,
        tab: 'ignore',
        rows: [],
        rowFilter: 'all',
        profile: null,
        opt: { owned: true, wish: true },
        tags: { publisher: [], developer: [] },
        scanned: false,
        dragged: false
    };

    const cleanState = {
        busy: false,
        stop: false,
        mySteamId: null,
        lastGroupsError: '',
        filter: 'all',
        failedUrls: [],
        stats: { total: 0, success: 0, skipped: 0, fail: 0 }
    };

    const taskState = {
        stop: false,
        filter: 'all',
        open: {},
        limit: 50,
        lastDue: -1,
        undo: null,
        resFilter: 'all',
        resStats: { total: 0, success: 0, skipped: 0, fail: 0 }
    };

    const pageCtx = {
        href: '',
        kind: 'store',
        badge: 'Steam 商店',
        info: { publishers: [], developers: [] },
        infoHref: '',
        loadingInfo: false
    };

    let profileAt = 0;

    function tagList(kind) {
        return kind === 'developer' ? state.tags.developer : state.tags.publisher;
    }

    function addTags(kind, list) {
        const arr = tagList(kind);
        let n = 0;
        (list || []).forEach((raw) => {
            const v = String(raw || '').replace(/\s+/g, ' ').trim();
            if (!v || arr.indexOf(v) >= 0) return;
            arr.push(v);
            n++;
        });
        return n;
    }

    function allTags() {
        return state.tags.publisher.concat(state.tags.developer);
    }

    // --- 内联图标 ---
    const ICONS = {
        steam: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.8"/><circle cx="15" cy="9.2" r="2.6" stroke="currentColor" stroke-width="1.7"/><circle cx="10.2" cy="15.2" r="2" stroke="currentColor" stroke-width="1.7"/><path d="M12.9 10.9l-1.4 2.5M4.2 13.8l4.1 1.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
        ignore: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true"><path d="M2.2 8s2.1-3.8 5.8-3.8S13.8 8 13.8 8s-2.1 3.8-5.8 3.8S2.2 8 2.2 8Z" stroke="currentColor" stroke-width="1.35"/><path d="M3 13 13 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
        clean: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true"><path d="M3.2 4.5h9.6M6 4.5V3.1c0-.5.4-.9.9-.9h2.2c.5 0 .9.4.9.9v1.4M4.6 4.5l.6 8.3c0 .6.5 1 1.1 1h3.4c.6 0 1-.4 1.1-1l.6-8.3" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        task: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.8" stroke="currentColor" stroke-width="1.35"/><path d="M5.2 8.2 7.2 10.1 10.9 6.1" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        settings: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="2.1" stroke="currentColor" stroke-width="1.35"/><path d="M6.8 2.2h2.4l.4 1.5c.4.1.8.3 1.1.5l1.4-.6 1.2 2.1-1.1 1c.1.4.1.8.1 1.3s0 .9-.1 1.3l1.1 1-1.2 2.1-1.4-.6c-.3.2-.7.4-1.1.5l-.4 1.5H6.8l-.4-1.5c-.4-.1-.8-.3-1.1-.5l-1.4.6-1.2-2.1 1.1-1c-.1-.4-.1-.8-.1-1.3s0-.9.1-1.3l-1.1-1 1.2-2.1 1.4.6c.3-.2.7-.4 1.1-.5l.4-1.5Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/></svg>',
        chevron: '<svg class="cw" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        info: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.2" stroke="currentColor" stroke-width="1.35"/><path d="M8 7.2v3.6M8 4.9h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
        close: '<svg viewBox="0 0 14 14" width="13" height="13" fill="none" aria-hidden="true"><path d="M3.2 3.2l7.6 7.6M10.8 3.2l-7.6 7.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
        reset: '<svg viewBox="0 0 14 14" width="13" height="13" fill="none" aria-hidden="true"><path d="M2.5 5.5H5.5V2.5M11.5 8.5H8.5V11.5M2.8 5.2A4.8 4.8 0 0 1 11 4.2M11.2 8.8A4.8 4.8 0 0 1 3 9.8" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        shield: '<svg viewBox="0 0 14 14" width="11" height="11" fill="none" aria-hidden="true"><path d="M7 1.6 2.5 3.4v3.4c0 2.7 1.9 4.7 4.5 5.6 2.6-.9 4.5-2.9 4.5-5.6V3.4L7 1.6Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>'
    };

    // --- 样式表 ---
    const CSS = `
:host {
    all: initial;
    display: block;
    font: 13px/1.5 "Motiva Sans", "Segoe UI", "PingFang SC", "Microsoft YaHei", Arial, sans-serif;
    color: #c7d5e0;
    text-align: left;
    --stk-top: #171a21;
    --stk-bg: #1b2838;
    --stk-bg-deep: #16202d;
    --stk-well: #0e1622;
    --stk-card: rgba(11, 18, 28, 0.52);
    --stk-border: #2a475e;
    --stk-border-soft: rgba(102, 192, 244, 0.14);
    --stk-blue: #66c0f4;
    --stk-blue-hi: #47bfff;
    --stk-blue-deep: #1a9fff;
    --stk-green: #a4d007;
    --stk-green-hi: #d2efa9;
    --stk-warn: #e6b85c;
    --stk-bad: #e37b7b;
    --stk-prot: #c79ac0;
    --stk-text-hi: #ffffff;
    --stk-text: #c7d5e0;
    --stk-text-dim: #8f98a0;
    --stk-text-mute: #677788;
}
:host * { box-sizing: border-box; }
:host { color-scheme: dark; }
[hidden] { display: none !important; }
:focus-visible { outline: 2px solid var(--stk-blue); outline-offset: 2px; }
.spi-sr {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}

/* 滚动条 */
.stk-scroll,
.spi-table,
.spi-list,
.stk-task-res-list,
.spi-area,
.spi-json {
    scrollbar-width: thin;
    scrollbar-color: #2a475e rgba(0, 0, 0, 0.25);
}
.stk-scroll::-webkit-scrollbar,
.spi-table::-webkit-scrollbar,
.spi-list::-webkit-scrollbar,
.stk-task-res-list::-webkit-scrollbar,
.spi-area::-webkit-scrollbar,
.spi-json::-webkit-scrollbar { width: 7px; height: 7px; }
.stk-scroll::-webkit-scrollbar-track,
.spi-table::-webkit-scrollbar-track,
.spi-list::-webkit-scrollbar-track,
.stk-task-res-list::-webkit-scrollbar-track,
.spi-area::-webkit-scrollbar-track,
.spi-json::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.25); }
.stk-scroll::-webkit-scrollbar-thumb,
.spi-table::-webkit-scrollbar-thumb,
.spi-list::-webkit-scrollbar-thumb,
.stk-task-res-list::-webkit-scrollbar-thumb,
.spi-area::-webkit-scrollbar-thumb,
.spi-json::-webkit-scrollbar-thumb { background: #2a475e; border-radius: 3px; }
.stk-scroll::-webkit-scrollbar-thumb:hover,
.spi-table::-webkit-scrollbar-thumb:hover,
.spi-list::-webkit-scrollbar-thumb:hover,
.stk-task-res-list::-webkit-scrollbar-thumb:hover,
.spi-area::-webkit-scrollbar-thumb:hover,
.spi-json::-webkit-scrollbar-thumb:hover { background: #3d6b8e; }
.stk-scroll::-webkit-scrollbar-corner,
.spi-table::-webkit-scrollbar-corner,
.spi-list::-webkit-scrollbar-corner,
.stk-task-res-list::-webkit-scrollbar-corner,
.spi-area::-webkit-scrollbar-corner,
.spi-json::-webkit-scrollbar-corner { background: transparent; }

/* 悬浮按钮 */
.spi-fab {
    position: fixed;
    right: 16px;
    top: 132px;
    z-index: 2147483000;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 36px;
    padding: 0 13px 0 10px;
    background: linear-gradient(180deg, #24384d 0%, #171a21 100%);
    color: var(--stk-text);
    border: 1px solid rgba(102, 192, 244, 0.35);
    border-radius: 3px;
    font: 500 13px/1 "Motiva Sans", "Segoe UI", "Microsoft YaHei", Arial, sans-serif;
    letter-spacing: 0.2px;
    cursor: grab;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(102, 192, 244, 0.25);
    user-select: none;
    touch-action: none;
    transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;
}
.spi-fab:hover {
    background: linear-gradient(180deg, #2e4b68 0%, #1b2838 100%);
    border-color: var(--stk-blue);
    color: var(--stk-text-hi);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.72), 0 0 12px rgba(102, 192, 244, 0.24);
}
.spi-fab:active { transform: translateY(1px); }
.spi-fab.dragging {
    cursor: grabbing;
    transform: none;
    transition: none;
    opacity: 0.92;
    border-color: var(--stk-blue-hi);
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.78), 0 0 14px rgba(102, 192, 244, 0.38);
}
.stk-fab-grip {
    display: inline-flex;
    flex-direction: column;
    gap: 2px;
    opacity: 0.45;
    margin-right: 1px;
}
.stk-fab-grip i {
    display: block;
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: var(--stk-blue);
}
.spi-fab:hover .stk-fab-grip { opacity: 0.85; }
.spi-fab.on {
    background: linear-gradient(90deg, #75b022 5%, #588a1b 95%);
    border-color: #a4d007;
    color: #fff;
}
.spi-fab .stk-fab-ic {
    display: inline-flex;
    align-items: center;
    color: var(--stk-blue);
}
.spi-fab.busy {
    border-color: var(--stk-blue-hi);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.65), 0 0 10px rgba(71, 191, 255, 0.35);
}
.spi-fab.busy .stk-fab-dot {
    background: var(--stk-blue-hi);
    box-shadow: 0 0 8px var(--stk-blue-hi);
    animation: stk-pulse 1.1s ease-in-out infinite;
}
.stk-fab-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--stk-blue);
    flex: 0 0 auto;
}
@keyframes stk-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.75); }
}
.spi-badge {
    display: none;
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    border-radius: 2px;
    background: linear-gradient(180deg, #a4d007 0%, #75b022 100%);
    color: #101822;
    font: 700 11px/18px "Motiva Sans", Arial, sans-serif;
    text-align: center;
    font-variant-numeric: tabular-nums;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
}
.spi-badge.on { display: inline-block; }

/* 主面板 */
.spi-panel {
    position: fixed;
    right: 16px;
    top: 76px;
    z-index: 2147483000;
    width: 500px;
    max-width: calc(100vw - 24px);
    background: linear-gradient(180deg, #1f2e40 0%, #16202d 42%, #131c28 100%);
    border: 1px solid #2a475e;
    border-radius: 3px;
    box-shadow: 0 14px 40px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(0, 0, 0, 0.45);
    overflow: hidden;
    display: none;
}
.spi-panel::before {
    content: "";
    display: block;
    height: 2px;
    background: linear-gradient(90deg, #66c0f4 0%, #1a9fff 45%, rgba(26, 159, 255, 0.12) 100%);
}
.stk-shell {
    display: flex;
    flex-direction: column;
    max-height: min(680px, calc(100vh - 96px));
}

/* 标题栏 */
.spi-hd {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 9px 12px;
    background: linear-gradient(180deg, #1b222c 0%, #171a21 100%);
    border-bottom: 1px solid rgba(102, 192, 244, 0.12);
    cursor: grab;
    user-select: none;
}
.spi-hd:active { cursor: grabbing; }
.stk-brand {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    color: var(--stk-blue);
    min-width: 0;
}
.spi-hd b {
    font-weight: 600;
    font-size: 14px;
    color: var(--stk-text-hi);
    letter-spacing: 0.3px;
    white-space: nowrap;
}
.stk-ctx-pill {
    display: inline-flex;
    align-items: center;
    max-width: 185px;
    padding: 1px 7px;
    border-radius: 2px;
    background: rgba(102, 192, 244, 0.12);
    border: 1px solid rgba(102, 192, 244, 0.24);
    color: var(--stk-blue);
    font-size: 11px;
    line-height: 18px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.stk-hd-actions {
    margin-left: auto;
    display: inline-flex;
    align-items: center;
    gap: 4px;
}
.spi-x {
    width: 26px;
    height: 26px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 0;
    border-radius: 2px;
    background: transparent;
    cursor: pointer;
    color: var(--stk-text-dim);
    padding: 0;
    transition: background-color 0.15s ease, color 0.15s ease;
}
.spi-x:hover { background: rgba(102, 192, 244, 0.16); color: #fff; }
.spi-x.close:hover { background: rgba(185, 56, 56, 0.85); color: #fff; }

/* 标签栏与速度 */
.spi-tabs {
    display: flex;
    align-items: center;
    gap: 2px;
    padding: 0 10px;
    background: #171a21;
    border-bottom: 1px solid var(--stk-border);
}
.spi-sel.sm {
    min-height: 24px;
    padding: 2px 6px;
    font-size: 11.5px;
    background: rgba(14, 22, 34, 0.85);
    border-color: rgba(102, 192, 244, 0.25);
}
.spi-tab {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: transparent;
    border: 0;
    border-bottom: 2px solid transparent;
    color: var(--stk-text-dim);
    padding: 9px 12px 8px;
    font: 500 13px/1.2 "Motiva Sans", "Segoe UI", "Microsoft YaHei", Arial, sans-serif;
    cursor: pointer;
    white-space: nowrap;
    transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}
.spi-tab:hover { color: var(--stk-text-hi); background: rgba(102, 192, 244, 0.08); }
.spi-tab.on {
    color: var(--stk-text-hi);
    background: linear-gradient(180deg, rgba(102, 192, 244, 0.14) 0%, rgba(42, 71, 94, 0.35) 100%);
    border-bottom-color: var(--stk-blue);
}
.spi-tab.on svg { color: var(--stk-blue); }
.stk-tab-num {
    display: none;
    min-width: 17px;
    padding: 0 5px;
    border-radius: 2px;
    background: rgba(102, 192, 244, 0.18);
    color: var(--stk-blue);
    font: 600 11px/16px "Motiva Sans", Arial, sans-serif;
    font-variant-numeric: tabular-nums;
    text-align: center;
}
.stk-tab-num.on { display: inline-block; }
.stk-tab-num.due { background: #5c7f2a; color: #e8f8c0; }

/* 内容区 */
.spi-bd {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-height: 0;
    overflow: hidden;
}
.spi-view {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-height: 0;
}
.stk-scroll {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    padding: 12px;
    overscroll-behavior: contain;
    scroll-padding-top: 12px;
}

/* 卡片与上下文提示 */
.stk-card {
    background: var(--stk-card);
    border: 1px solid var(--stk-border-soft);
    border-radius: 2px;
    padding: 10px;
    margin-bottom: 10px;
}
.stk-card:last-child { margin-bottom: 0; }

.stk-ctx {
    background: linear-gradient(90deg, rgba(26, 159, 255, 0.13) 0%, rgba(42, 71, 94, 0.28) 100%);
    border: 1px solid rgba(102, 192, 244, 0.28);
    border-left: 3px solid var(--stk-blue);
    border-radius: 2px;
    padding: 9px 10px;
    margin-bottom: 10px;
}
.stk-ctx.due-alert {
    background: linear-gradient(90deg, rgba(117, 176, 34, 0.18) 0%, rgba(42, 71, 94, 0.22) 100%);
    border-color: rgba(164, 208, 7, 0.35);
    border-left-color: var(--stk-green);
}
.stk-ctx.warn-alert {
    background: linear-gradient(90deg, rgba(230, 184, 92, 0.16) 0%, rgba(42, 71, 94, 0.24) 100%);
    border-color: rgba(230, 184, 92, 0.38);
    border-left-color: var(--stk-warn);
}
.stk-set-hd {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    padding-bottom: 6px;
    border-bottom: 1px solid var(--stk-border-soft);
}
.stk-set-title {
    font-size: 12.5px;
    font-weight: 600;
    color: var(--stk-text-hi);
}
.stk-set-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
}
.stk-set-row + .stk-set-row {
    margin-top: 9px;
    padding-top: 9px;
    border-top: 1px solid rgba(102, 192, 244, 0.08);
}
.stk-set-meta {
    flex: 1 1 180px;
    min-width: 0;
}
.stk-set-name {
    font-size: 12px;
    color: var(--stk-text);
    font-weight: 500;
}
.stk-set-desc {
    font-size: 11px;
    color: var(--stk-text-dim);
    margin-top: 1px;
}
.stk-ctx-top {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
}
.stk-ctx-title {
    font-size: 12px;
    font-weight: 600;
    color: var(--stk-text-hi);
}
.stk-ctx-sub {
    font-size: 12px;
    color: var(--stk-text-dim);
}
.stk-ctx-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-top: 7px;
}
.stk-qchip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 2px;
    border: 1px solid rgba(102, 192, 244, 0.3);
    background: rgba(14, 22, 34, 0.65);
    color: var(--stk-text);
    font: 12px/18px "Motiva Sans", "Segoe UI", "Microsoft YaHei", Arial, sans-serif;
    cursor: pointer;
    transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.stk-qchip:hover {
    background: rgba(102, 192, 244, 0.2);
    border-color: var(--stk-blue);
    color: #fff;
}
.stk-qchip.added {
    background: rgba(117, 176, 34, 0.2);
    border-color: rgba(164, 208, 7, 0.55);
    color: var(--stk-green-hi);
}
.stk-qchip small {
    color: var(--stk-blue);
    font-size: 10px;
    opacity: 0.9;
}
.stk-qchip.added small { color: var(--stk-green); }

.stk-ignored-banner {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
    padding: 7px 9px;
    border-radius: 2px;
    background: rgba(230, 184, 92, 0.1);
    border: 1px solid rgba(230, 184, 92, 0.32);
    color: var(--stk-warn);
    font-size: 12px;
}

.spi-fld { margin-bottom: 9px; }
.spi-fld:last-child { margin-bottom: 0; }
.spi-fld-hd {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 5px;
    color: var(--stk-text-dim);
    font-size: 12px;
    font-weight: 500;
}
.spi-fld-n {
    color: var(--stk-blue);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
}
.stk-breakdown {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    flex-wrap: wrap;
}
.stk-mini-pill {
    padding: 0 5px;
    border-radius: 2px;
    background: rgba(42, 71, 94, 0.6);
    color: var(--stk-text);
    font-size: 11px;
    line-height: 17px;
    font-variant-numeric: tabular-nums;
}
.stk-link-btn {
    background: transparent;
    border: 0;
    padding: 1px 5px;
    border-radius: 2px;
    color: var(--stk-blue);
    font: 12px/1.4 "Motiva Sans", "Microsoft YaHei", Arial, sans-serif;
    cursor: pointer;
    transition: background-color 0.14s ease, color 0.14s ease;
}
.stk-link-btn:hover { background: rgba(102, 192, 244, 0.15); color: #fff; }
.stk-link-btn.dim { color: var(--stk-text-dim); }
.stk-link-btn.dim:hover { color: var(--stk-text-hi); }

.spi-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    min-height: 34px;
    padding: 4px 5px;
    background: var(--stk-well);
    border: 1px solid var(--stk-border);
    border-radius: 2px;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.5);
    cursor: text;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.spi-tags:hover { border-color: #3d6b8e; }
.spi-tags:focus-within {
    border-color: var(--stk-blue);
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(102, 192, 244, 0.25);
}
.spi-lock .spi-tags { opacity: 0.65; cursor: default; }
.spi-chip {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    max-width: 100%;
    padding: 0 0 0 8px;
    background: linear-gradient(180deg, #315370 0%, #243f57 100%);
    border: 1px solid rgba(102, 192, 244, 0.25);
    border-radius: 2px;
    color: #e4eef7;
    font-size: 12px;
    line-height: 22px;
}
.spi-chip em {
    flex: 0 1 auto;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-style: normal;
}
.spi-chip-x {
    flex: 0 0 auto;
    width: 22px;
    height: 22px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 0;
    border-radius: 1px;
    background: transparent;
    color: var(--stk-text-dim);
    cursor: pointer;
    font: 14px/1 Arial, sans-serif;
    padding: 0;
    transition: background-color 0.14s ease, color 0.14s ease;
}
.spi-chip-x:hover { background: #a63d3d; color: #fff; }
.spi-lock .spi-chip-x { opacity: 0.3; pointer-events: none; }
.spi-in {
    flex: 1 1 80px;
    min-width: 80px;
    background: transparent;
    border: 0;
    outline: none;
    color: #e4eef7;
    font: 13px/24px "Motiva Sans", "Segoe UI", "Microsoft YaHei", Arial, sans-serif;
    padding: 0 4px;
}
.spi-in::placeholder { color: var(--stk-text-mute); }
.spi-in:disabled { color: var(--stk-text-mute); }

.spi-area, .spi-json {
    width: 100%;
    height: 148px;
    min-height: 148px;
    resize: vertical;
    background: var(--stk-well);
    color: #dfe9f2;
    border: 1px solid var(--stk-border);
    border-radius: 2px;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.55);
    padding: 8px 9px;
    font: 12.5px/1.6 ui-monospace, SFMono-Regular, Menlo, Consolas, "Microsoft YaHei", monospace;
    outline: none;
    display: block;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.spi-area.short { height: 82px; min-height: 64px; }
.spi-json { height: 90px; min-height: 68px; font-size: 12px; }
.spi-area:focus, .spi-json:focus {
    border-color: var(--stk-blue);
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(102, 192, 244, 0.25);
}
.spi-area::placeholder, .spi-json::placeholder {
    color: var(--stk-text-mute);
    font-family: "Motiva Sans", "Segoe UI", "Microsoft YaHei", Arial, sans-serif;
}

.spi-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 9px;
}
.spi-row.tight { margin-top: 6px; }
.grow { flex: 1 1 auto; }
.spi-lab {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 26px;
    cursor: pointer;
    color: var(--stk-text);
    font-size: 12px;
    user-select: none;
}
.spi-lab input {
    accent-color: var(--stk-blue);
    margin: 0;
    width: 15px;
    height: 15px;
    cursor: pointer;
}
.spi-sel {
    background: var(--stk-well);
    color: var(--stk-text);
    border: 1px solid var(--stk-border);
    border-radius: 2px;
    font: 12px/1.4 "Motiva Sans", "Microsoft YaHei", Arial, sans-serif;
    padding: 4px 8px;
    min-height: 28px;
    outline: none;
    cursor: pointer;
}
.spi-sel:hover { border-color: #3d6b8e; }
.spi-sel:focus { border-color: var(--stk-blue); }

/* 按钮 */
.spi-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    background: linear-gradient(180deg, rgba(102, 192, 244, 0.24) 0%, rgba(42, 71, 94, 0.85) 100%);
    color: #e4f3fc;
    border: 1px solid rgba(102, 192, 244, 0.28);
    border-radius: 2px;
    padding: 5px 13px;
    min-height: 30px;
    font: 500 12.5px/1.3 "Motiva Sans", "Segoe UI", "Microsoft YaHei", Arial, sans-serif;
    cursor: pointer;
    white-space: nowrap;
    touch-action: manipulation;
    text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
    transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, opacity 0.15s ease;
}
.spi-btn:hover:not(:disabled) {
    background: linear-gradient(180deg, #47bfff 0%, #1a9fff 100%);
    border-color: #66c0f4;
    color: #ffffff;
}
.spi-btn:active:not(:disabled) {
    background: linear-gradient(180deg, #1a9fff 0%, #167bc2 100%);
}
.spi-btn:disabled { opacity: 0.42; cursor: default; }

.spi-btn.pri {
    background: linear-gradient(90deg, #75b022 5%, #588a1b 95%);
    border-color: rgba(164, 208, 7, 0.55);
    color: #e4f6be;
}
.spi-btn.pri:hover:not(:disabled) {
    background: linear-gradient(90deg, #8ed629 5%, #6aa621 95%);
    border-color: #b7e51c;
    color: #ffffff;
}
.spi-btn.pri:active:not(:disabled) {
    background: linear-gradient(90deg, #5e8f1a 5%, #497215 95%);
}

.spi-btn.dim {
    background: linear-gradient(180deg, #273b4f 0%, #1d2d3d 100%);
    border-color: rgba(102, 192, 244, 0.18);
    color: var(--stk-text);
}
.spi-btn.dim:hover:not(:disabled) {
    background: linear-gradient(180deg, #324c66 0%, #253b50 100%);
    border-color: rgba(102, 192, 244, 0.4);
    color: #ffffff;
}

.spi-btn.danger {
    background: linear-gradient(180deg, #7c3030 0%, #5e2222 100%);
    border-color: rgba(227, 123, 123, 0.45);
    color: #ffe2e2;
}
.spi-btn.danger:hover:not(:disabled) {
    background: linear-gradient(180deg, #9c3d3d 0%, #782c2c 100%);
    color: #ffffff;
}

.spi-btn.sm {
    min-height: 25px;
    padding: 3px 9px;
    font-size: 12px;
}

/* 结果区与表格 */
.spi-sum {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 10px;
    padding: 8px 10px;
    background: rgba(14, 22, 34, 0.65);
    border: 1px solid var(--stk-border-soft);
    border-radius: 2px;
    color: var(--stk-text-dim);
    font-size: 12px;
    line-height: 1.5;
}
.spi-sum b { color: var(--stk-text-hi); font-weight: 600; font-variant-numeric: tabular-nums; }
.spi-sum .hi b { color: var(--stk-blue); }

.spi-list {
    margin-top: 8px;
    max-height: 240px;
    overflow-y: auto;
    border: 1px solid var(--stk-border-soft);
    border-radius: 2px;
    background: rgba(14, 22, 34, 0.48);
}
.spi-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 9px;
    border-bottom: 1px solid rgba(42, 71, 94, 0.38);
    font-size: 12px;
    transition: background-color 0.12s ease;
}
.spi-item:last-child { border-bottom: 0; }
.spi-item:hover { background: rgba(102, 192, 244, 0.08); }
.spi-item .n {
    flex: 1 1 auto;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--stk-text);
    text-decoration: none;
}
.spi-item a.n:hover { color: var(--stk-blue); text-decoration: underline; }
.spi-item .i {
    flex: 0 0 auto;
    color: var(--stk-text-mute);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
}
.spi-tag {
    flex: 0 0 auto;
    padding: 0 6px;
    border-radius: 2px;
    font-size: 11px;
    line-height: 18px;
}
.spi-tag.ignored { background: rgba(143, 152, 160, 0.16); color: #9ea8b2; }
.spi-tag.owned { background: rgba(117, 176, 34, 0.22); color: var(--stk-green); }
.spi-tag.wish { background: rgba(102, 192, 244, 0.18); color: var(--stk-blue); }

.stk-clean-res-bar {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-wrap: wrap;
    margin-bottom: 6px;
}
.spi-table {
    max-height: 250px;
    overflow: auto;
    border: 1px solid var(--stk-border-soft);
    border-radius: 2px;
    background: rgba(14, 22, 34, 0.55);
    display: none;
}
.spi-table table { width: 100%; border-collapse: collapse; font-size: 12px; }
.spi-table th {
    position: sticky;
    top: 0;
    z-index: 1;
    background: #172332;
    color: var(--stk-text-dim);
    font-weight: 600;
    text-align: left;
    padding: 6px 8px;
    border-bottom: 1px solid var(--stk-border);
}
.spi-table td {
    padding: 6px 8px;
    border-bottom: 1px solid rgba(42, 71, 94, 0.35);
    vertical-align: top;
}
.spi-table th:nth-child(2),
.spi-table td:nth-child(2) { white-space: nowrap; }
.spi-table tbody tr:hover { background: rgba(102, 192, 244, 0.06); }
.spi-table a, .cell-link { color: var(--stk-blue); text-decoration: none; }
.spi-table a:hover, .cell-link:hover { text-decoration: underline; }

.stk-tip {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    margin-top: 8px;
    padding: 6px 8px;
    border-radius: 2px;
    background: rgba(230, 184, 92, 0.08);
    border-left: 2px solid var(--stk-warn);
    color: #d6c396;
    font-size: 11.5px;
    line-height: 1.5;
}
.stk-tip svg { flex: 0 0 auto; margin-top: 2px; color: var(--stk-warn); }

.spi-sec {
    background: var(--stk-card);
    border: 1px solid var(--stk-border-soft);
    border-radius: 2px;
    margin-bottom: 10px;
    overflow: hidden;
}
.spi-sec-hd {
    display: flex;
    align-items: center;
    gap: 7px;
    width: 100%;
    min-height: 32px;
    padding: 6px 10px;
    background: rgba(23, 26, 33, 0.45);
    border: 0;
    text-align: left;
    color: var(--stk-text);
    font: 500 12px/1.4 "Motiva Sans", "Microsoft YaHei", Arial, sans-serif;
    cursor: pointer;
    user-select: none;
    transition: background-color 0.14s ease, color 0.14s ease;
}
.spi-sec-hd:hover { background: rgba(102, 192, 244, 0.1); color: #fff; }
.spi-sec-hd .cw {
    flex: 0 0 auto;
    width: 13px;
    height: 13px;
    color: var(--stk-blue);
    transition: transform 0.15s ease;
}
.spi-sec-hd[aria-expanded="true"] .cw { transform: rotate(90deg); }
.spi-sec-bd {
    padding: 10px;
    border-top: 1px solid var(--stk-border-soft);
}
.spi-hint { margin: 0 0 8px; color: var(--stk-text-dim); font-size: 12px; line-height: 1.55; }

.spi-filter {
    display: flex;
    align-items: center;
    gap: 4px;
    margin: 0 0 8px;
    flex-wrap: wrap;
}
.spi-filter button {
    background: rgba(14, 22, 34, 0.55);
    border: 1px solid transparent;
    border-radius: 2px;
    color: var(--stk-text-dim);
    padding: 4px 9px;
    min-height: 26px;
    font: 12px/1.3 "Motiva Sans", "Microsoft YaHei", Arial, sans-serif;
    cursor: pointer;
    white-space: nowrap;
    transition: background-color 0.14s ease, color 0.14s ease, border-color 0.14s ease;
}
.spi-filter button:hover { background: rgba(42, 71, 94, 0.6); color: var(--stk-text-hi); }
.spi-filter button.on {
    background: #2a475e;
    color: #ffffff;
    border-color: rgba(102, 192, 244, 0.45);
}
.spi-filter .n {
    margin-left: auto;
    color: var(--stk-text-dim);
    font-size: 11.5px;
    font-variant-numeric: tabular-nums;
}

/* 任务卡片 */
.spi-recs { display: flex; flex-direction: column; gap: 7px; }
.spi-rec {
    background: rgba(14, 22, 34, 0.65);
    border: 1px solid var(--stk-border-soft);
    border-left: 3px solid #3a546d;
    border-radius: 2px;
    padding: 8px 10px;
    transition: border-color 0.14s ease, background-color 0.14s ease;
}
.spi-rec:hover { background: rgba(20, 32, 48, 0.8); border-color: rgba(102, 192, 244, 0.28); }
.spi-rec.due {
    border-color: rgba(164, 208, 7, 0.32);
    border-left-color: var(--stk-green);
}
.spi-rec.wait { border-left-color: var(--stk-blue); }
.spi-rec.warn { border-left-color: var(--stk-warn); }

.spi-rec-hd { display: flex; align-items: center; gap: 7px; min-width: 0; }
.stk-site-tag {
    flex: 0 0 auto;
    padding: 1px 5px;
    border-radius: 2px;
    font-size: 10.5px;
    font-weight: 600;
    line-height: 16px;
    letter-spacing: 0.2px;
    background: rgba(102, 192, 244, 0.14);
    color: var(--stk-blue);
}
.stk-site-tag.gamesforfarm {
    background: rgba(199, 154, 192, 0.15);
    color: #d9b0d3;
}
.spi-rec-hd a {
    flex: 1 1 auto;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: #e4eef7;
    text-decoration: none;
    font-size: 12.5px;
    font-weight: 500;
    min-width: 0;
}
.spi-rec-hd a:hover { color: var(--stk-blue); text-decoration: underline; }
.spi-pill {
    flex: 0 0 auto;
    text-align: center;
    padding: 1px 7px;
    border-radius: 2px;
    font-size: 11px;
    line-height: 18px;
    background: #2f3a44;
    color: var(--stk-text);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
}
.spi-pill.ok { background: rgba(117, 176, 34, 0.26); color: var(--stk-green); }
.spi-pill.wait { background: rgba(102, 192, 244, 0.16); color: var(--stk-blue); }
.spi-pill.warn { background: rgba(230, 184, 92, 0.18); color: var(--stk-warn); }
.spi-pill.prot {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    background: rgba(199, 154, 192, 0.16);
    color: var(--stk-prot);
}
.stk-sec-badge {
    margin-left: auto;
    padding: 0 6px;
    border-radius: 2px;
    font-size: 11px;
    line-height: 18px;
    background: rgba(143, 152, 160, 0.16);
    color: var(--stk-text-dim);
}
.stk-sec-badge.on {
    background: rgba(117, 176, 34, 0.24);
    color: var(--stk-green);
}
.stk-asf-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 7px;
}
.stk-asf-grid .full { grid-column: 1 / -1; }
.stk-asf-lbl {
    display: block;
    margin-bottom: 3px;
    font-size: 11.5px;
    color: var(--stk-text-dim);
}
.stk-asf-in {
    width: 100%;
    height: 30px;
    padding: 0 8px;
    background: var(--stk-well);
    color: #e4eef7;
    border: 1px solid var(--stk-border);
    border-radius: 2px;
    font: 12px/30px ui-monospace, SFMono-Regular, Menlo, Consolas, "Microsoft YaHei", monospace;
    outline: none;
}
.stk-asf-in:focus {
    border-color: var(--stk-blue);
    box-shadow: 0 0 0 1px rgba(102, 192, 244, 0.22);
}
.stk-asf-in:disabled { opacity: 0.45; cursor: not-allowed; }
.stk-asf-in::placeholder {
    color: var(--stk-text-mute);
    font-family: "Motiva Sans", "Segoe UI", "Microsoft YaHei", Arial, sans-serif;
}
.stk-play-list {
    margin-top: 7px;
    display: flex;
    flex-direction: column;
    gap: 5px;
}
.stk-play-row {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
    padding: 5px 8px;
    border-radius: 2px;
    background: rgba(14, 22, 34, 0.62);
    border: 1px solid rgba(102, 192, 244, 0.2);
}
.stk-play-info {
    flex: 1 1 150px;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 5px;
    flex-wrap: wrap;
    font-size: 11.5px;
    color: var(--stk-text);
}
.stk-play-info a {
    color: var(--stk-blue);
    text-decoration: none;
    font-weight: 500;
}
.stk-play-info a:hover { text-decoration: underline; }
.stk-play-acts {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    flex: 0 0 auto;
}
.stk-asf-btn {
    border: 1px solid rgba(102, 192, 244, 0.45);
    border-radius: 2px;
    background: rgba(102, 192, 244, 0.14);
    color: var(--stk-blue);
    padding: 1px 7px;
    font: 500 11px/18px "Motiva Sans", "Microsoft YaHei", Arial, sans-serif;
    cursor: pointer;
    white-space: nowrap;
}
.stk-asf-btn:hover { background: rgba(102, 192, 244, 0.28); color: #fff; }
.stk-asf-btn.stop {
    border-color: rgba(227, 123, 123, 0.55);
    background: rgba(166, 61, 61, 0.26);
    color: #ffd3d3;
}
.stk-asf-btn.stop:hover { background: #9c3d3d; color: #fff; }
.stk-asf-btn.done {
    border-color: rgba(164, 208, 7, 0.45);
    background: rgba(164, 208, 7, 0.14);
    color: #beee11;
}
.stk-asf-btn.done:hover { background: rgba(164, 208, 7, 0.28); color: #fff; }
.stk-asf-btn.rm {
    border-color: rgba(230, 184, 92, 0.42);
    background: rgba(230, 184, 92, 0.12);
    color: var(--stk-warn);
}
.stk-asf-btn.rm:hover { background: rgba(230, 184, 92, 0.26); color: #fff3d6; }
.spi-rec-tg {
    flex: 0 0 auto;
    min-height: 22px;
    display: inline-flex;
    align-items: center;
    padding: 0 6px;
    border: 0;
    border-radius: 2px;
    background: transparent;
    color: var(--stk-text-dim);
    font: 11.5px/1.4 "Motiva Sans", "Microsoft YaHei", Arial, sans-serif;
    cursor: pointer;
    user-select: none;
    white-space: nowrap;
    transition: color 0.14s ease, background-color 0.14s ease;
}
.spi-rec-tg:hover { color: var(--stk-blue); background: rgba(102, 192, 244, 0.12); }
.spi-rec-x {
    flex: 0 0 auto;
    width: 22px;
    height: 22px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 0;
    border-radius: 2px;
    background: transparent;
    color: var(--stk-text-dim);
    cursor: pointer;
    font: 15px/1 Arial, sans-serif;
    padding: 0;
    transition: background-color 0.14s ease, color 0.14s ease;
}
.spi-rec-x:hover { background: #a63d3d; color: #fff; }
.spi-rec-bd {
    margin-top: 5px;
    color: var(--stk-text-dim);
    font-size: 11.5px;
    line-height: 1.6;
    word-break: break-word;
}
.stk-rec-meta {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
}
.stk-mark-done {
    margin-left: auto;
    flex: 0 0 auto;
    padding: 1px 8px;
    min-height: 22px;
    border-radius: 2px;
    border: 1px solid rgba(164, 208, 7, 0.5);
    background: rgba(117, 176, 34, 0.22);
    color: var(--stk-green-hi);
    font: 500 11.5px/18px "Motiva Sans", "Microsoft YaHei", Arial, sans-serif;
    cursor: pointer;
    white-space: nowrap;
    transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.stk-mark-done:hover {
    background: linear-gradient(90deg, #75b022 5%, #588a1b 95%);
    border-color: var(--stk-green);
    color: #ffffff;
}
.stk-clean-one {
    margin-left: auto;
    flex: 0 0 auto;
    padding: 1px 8px;
    min-height: 22px;
    border-radius: 2px;
    border: 1px solid rgba(102, 192, 244, 0.45);
    background: rgba(42, 71, 94, 0.55);
    color: #d8eefc;
    font: 500 11.5px/18px "Motiva Sans", "Microsoft YaHei", Arial, sans-serif;
    cursor: pointer;
    white-space: nowrap;
    transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.stk-clean-one:hover {
    background: linear-gradient(180deg, #47bfff 0%, #1a9fff 100%);
    border-color: var(--stk-blue);
    color: #ffffff;
}
.spi-rec-detail {
    margin-top: 7px;
    padding-top: 7px;
    border-top: 1px solid rgba(42, 71, 94, 0.45);
}
.stk-target-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
}
.stk-tchip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 7px;
    border-radius: 2px;
    background: rgba(42, 71, 94, 0.45);
    border: 1px solid rgba(102, 192, 244, 0.18);
    color: var(--stk-text);
    text-decoration: none;
    font-size: 11.5px;
    line-height: 17px;
}
.stk-tchip:hover {
    border-color: var(--stk-blue);
    color: #fff;
    background: rgba(42, 71, 94, 0.8);
}
.stk-tchip.prot {
    border-color: rgba(199, 154, 192, 0.45);
    background: rgba(59, 47, 58, 0.5);
    color: #e3c2df;
}
.stk-rec-note {
    margin-top: 5px;
    color: var(--stk-text-dim);
    font-size: 11.5px;
}
.spi-more { width: 100%; margin-top: 4px; }

/* 状态栏与结果明细 */
.stk-status {
    flex: 0 0 auto;
    position: relative;
    background: linear-gradient(180deg, #1b2838 0%, #16202d 100%);
    border-bottom: 1px solid var(--stk-border);
    padding: 7px 12px 8px;
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 36px;
}
.stk-status .spi-bar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 3px;
    margin: 0;
    border-radius: 0;
    background: rgba(14, 22, 34, 0.85);
    overflow: hidden;
}
.spi-bar i {
    display: block;
    height: 100%;
    width: 0;
    background: linear-gradient(90deg, #1a9fff 0%, #66c0f4 100%);
    box-shadow: 0 0 8px rgba(102, 192, 244, 0.55);
    transition: width 0.18s linear;
}
.spi-msg, .spi-note {
    flex: 1 1 auto;
    margin: 0;
    color: var(--stk-text-dim);
    font-size: 12px;
    line-height: 1.45;
    word-break: break-word;
    min-height: 18px;
}
.spi-msg.bad, .spi-note.bad { color: var(--stk-bad); }
.spi-msg.good, .spi-note.good { color: var(--stk-green); }

.stk-res-card {
    border-color: rgba(102, 192, 244, 0.28);
    background: rgba(11, 18, 28, 0.72);
}
.stk-res-hd {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 7px;
}
.stk-res-title {
    font-size: 12px;
    font-weight: 600;
    color: var(--stk-text-hi);
}
.stk-res-close {
    width: 22px;
    height: 22px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 0;
    border-radius: 2px;
    background: transparent;
    color: var(--stk-text-dim);
    cursor: pointer;
    font: 15px/1 Arial, sans-serif;
    padding: 0;
}
.stk-res-close:hover { background: rgba(102, 192, 244, 0.15); color: #fff; }
.stk-task-res-list {
    max-height: 190px;
    overflow-y: auto;
    border: 1px solid var(--stk-border-soft);
    border-radius: 2px;
    background: rgba(14, 22, 34, 0.58);
}
.stk-task-res-list::-webkit-scrollbar { width: 7px; height: 7px; }
.stk-task-res-list::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.25); }
.stk-task-res-list::-webkit-scrollbar-thumb { background: #2a475e; border-radius: 3px; }
.stk-tres-row {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 5px 8px;
    border-bottom: 1px solid rgba(42, 71, 94, 0.35);
    font-size: 12px;
    line-height: 1.5;
}
.stk-tres-row:last-child { border-bottom: 0; }
.stk-tres-row:hover { background: rgba(102, 192, 244, 0.06); }
.stk-tres-link {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--stk-blue);
    text-decoration: none;
}
.stk-tres-link:hover { text-decoration: underline; }
.stk-tres-st {
    flex: 0 1 auto;
    font-size: 11.5px;
    text-align: right;
    word-break: break-word;
}

.spi-undo {
    margin-left: auto;
    flex: 0 0 auto;
    background: rgba(102, 192, 244, 0.12);
    border: 1px solid rgba(102, 192, 244, 0.55);
    border-radius: 2px;
    color: var(--stk-blue);
    padding: 3px 9px;
    min-height: 24px;
    font: 12px/1.3 "Motiva Sans", "Microsoft YaHei", Arial, sans-serif;
    cursor: pointer;
}
.spi-undo:hover { background: #2a475e; color: #fff; }

.stk-empty {
    padding: 16px 12px;
    text-align: center;
    color: var(--stk-text-dim);
    font-size: 12px;
    line-height: 1.6;
    background: rgba(14, 22, 34, 0.35);
    border: 1px dashed rgba(102, 192, 244, 0.18);
    border-radius: 2px;
}

/* 确认弹窗 */
.spi-mask {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(9, 13, 19, 0.76);
    backdrop-filter: blur(2px);
    z-index: 2147483647;
    display: flex;
    align-items: center;
    justify-content: center;
}
.spi-dlg {
    width: 360px;
    max-width: calc(100vw - 32px);
    background: linear-gradient(180deg, #212e3f 0%, #16202d 100%);
    border: 1px solid #3a6386;
    border-top: 2px solid var(--stk-blue);
    border-radius: 3px;
    padding: 16px;
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.85);
}
.spi-dlg-hd {
    margin: 0 0 8px;
    color: var(--stk-text-hi);
    font-size: 14px;
    font-weight: 600;
}
.spi-dlg p {
    margin: 0 0 14px;
    color: #e4eef7;
    font-size: 13px;
    line-height: 1.65;
    white-space: pre-line;
}
.spi-dlg .r { display: flex; gap: 8px; justify-content: flex-end; }

@media (prefers-reduced-motion: reduce) {
    :host * { transition: none !important; animation: none !important; }
}
@media (max-width: 520px) {
    .spi-panel { right: 8px; top: 56px; width: calc(100vw - 16px); max-width: calc(100vw - 16px); }
    .stk-scroll { padding: 10px; }
    .spi-fab { right: 10px; top: 112px; }
    .stk-ctx-pill { display: none; }
    .spi-tab { padding: 9px 8px 8px; font-size: 12.5px; }
}
`;

    // --- UI 构建 ---
    function defaultTab() {
        if (taskSiteOf(location.href)) return 'task';
        if (/\/(wishlist|curator)(\/|$)/.test(location.pathname)) return 'clean';
        if (creatorOfPage()) return 'clean';
        return 'ignore';
    }

    function buildUI() {
        const host = document.createElement('div');
        host.id = 'steam-cleaner-host';
        const shadow = host.attachShadow({ mode: 'open' });

        const style = document.createElement('style');
        style.textContent = CSS;
        shadow.appendChild(style);

        const fab = document.createElement('button');
        fab.id = 'steam-toggle-panel-btn';
        fab.className = 'spi-fab';
        fab.type = 'button';
        fab.title = '点击打开 Steam 整理助手，按住可拖拽调整位置';
        fab.setAttribute('data-act', 'toggle');
        fab.setAttribute('aria-controls', 'steam-cleaner-panel');
        fab.setAttribute('aria-expanded', 'false');
        fab.setAttribute('aria-label', 'Steam 整理助手');
        fab.innerHTML = [
            '<span class="stk-fab-grip" aria-hidden="true"><i></i><i></i><i></i></span>',
            '<span class="stk-fab-ic">', ICONS.steam, '</span>',
            '<span class="stk-fab-dot" aria-hidden="true"></span>',
            '<span id="stk-fab-label">Steam 整理助手</span>',
            '<span class="spi-badge" id="stk-badge" aria-hidden="true"></span>'
        ].join('');
        shadow.appendChild(fab);

        const live = document.createElement('span');
        live.id = 'stk-live';
        live.className = 'spi-sr';
        live.setAttribute('role', 'status');
        live.setAttribute('aria-atomic', 'true');
        shadow.appendChild(live);

        const panel = document.createElement('div');
        panel.id = 'steam-cleaner-panel';
        panel.className = 'spi-panel';
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-label', 'Steam 整理助手');
        panel.innerHTML = `
<div class="stk-shell">
    <div class="spi-hd" id="stk-drag-hd" title="按住拖拽位置，双击复位">
        <span class="stk-brand" role="heading" aria-level="3">
            ${ICONS.steam}
            <b>Steam 整理助手</b>
        </span>
        <span class="stk-ctx-pill" id="stk-ctx-pill">Steam 商店</span>
        <div class="stk-hd-actions">
            <button class="spi-x" id="stk-reset-pos" type="button" data-act="reset-pos" title="复位悬浮按钮与面板位置" aria-label="复位位置" hidden>${ICONS.reset}</button>
            <button class="spi-x close" id="steam-panel-close" type="button" data-act="toggle" title="最小化到悬浮按钮 (Esc)" aria-label="关闭">${ICONS.close}</button>
        </div>
    </div>

    <div class="spi-tabs" role="tablist" aria-label="功能">
        <button class="spi-tab on" id="spi-tab-ignore" type="button" role="tab" data-act="tab" data-tab="ignore" aria-selected="true" aria-controls="spi-view-ignore">
            ${ICONS.ignore}<span>批量忽略</span><span class="stk-tab-num" id="stk-tnum-ignore"></span>
        </button>
        <button class="spi-tab" id="spi-tab-clean" type="button" role="tab" data-act="tab" data-tab="clean" aria-selected="false" aria-controls="spi-view-clean">
            ${ICONS.clean}<span>批量清理</span><span class="stk-tab-num" id="stk-tnum-clean"></span>
        </button>
        <button class="spi-tab" id="spi-tab-task" type="button" role="tab" data-act="tab" data-tab="task" aria-selected="false" aria-controls="spi-view-task">
            ${ICONS.task}<span>任务管理</span><span class="stk-tab-num due" id="stk-tnum-task"></span>
        </button>
        <button class="spi-tab" id="spi-tab-settings" type="button" role="tab" data-act="tab" data-tab="settings" aria-selected="false" aria-controls="spi-view-settings" style="margin-left:auto">
            ${ICONS.settings}<span>设置</span>
        </button>
    </div>

    <div class="spi-bd">
        <div class="spi-view" id="spi-view-ignore" role="tabpanel" aria-labelledby="spi-tab-ignore">
            <div class="stk-status">
                <div class="spi-msg" id="spi-msg" role="status">等待扫描或填入当前页发行商 / 开发商...</div>
                <div class="spi-bar" id="spi-bar" role="progressbar" aria-label="批量忽略进度" hidden><i></i></div>
            </div>
            <div class="stk-scroll" id="stk-scroll-ignore">
                <div class="stk-ctx" id="stk-ignore-ctx" hidden></div>

                <div class="stk-card stk-res-card" id="stk-ignore-res" hidden>
                    <div class="stk-res-hd">
                        <span class="stk-res-title">扫描结果</span>
                        <span class="grow"></span>
                        <button class="stk-res-close" type="button" data-act="ignore-res-close" title="收起扫描结果" aria-label="收起扫描结果">×</button>
                    </div>
                    <div class="spi-sum" id="spi-sum" hidden></div>
                    <div class="spi-row" id="spi-ops" hidden>
                        <button class="spi-btn pri" data-act="ignore" type="button">忽略</button>
                        <button class="spi-btn danger" data-act="stop" type="button" hidden>停止</button>
                        <span class="grow"></span>
                    </div>
                    <div class="spi-filter" id="stk-ignore-filter" style="margin-top:8px" role="group" aria-label="扫描结果筛选">
                        <button type="button" class="on" data-act="ignore-filter" data-v="all" aria-pressed="true">全部</button>
                        <button type="button" data-act="ignore-filter" data-v="todo" aria-pressed="false">待忽略</button>
                        <button type="button" data-act="ignore-filter" data-v="ignored" aria-pressed="false">已忽略</button>
                        <button type="button" data-act="ignore-filter" data-v="owned" aria-pressed="false">已拥有</button>
                        <button type="button" data-act="ignore-filter" data-v="wish" aria-pressed="false">愿望单</button>
                    </div>
                    <div class="spi-list" id="spi-list" hidden></div>
                </div>

                <div class="stk-card">
                    <div class="spi-fld">
                        <div class="spi-fld-hd">
                            <span>发行商</span>
                            <span class="spi-fld-n" id="spi-n-pub"></span>
                            <span class="grow"></span>
                            <button class="stk-link-btn dim" id="stk-clear-tags" type="button" data-act="clear-tags" hidden>清空全部</button>
                        </div>
                        <div class="spi-tags" id="spi-tags-pub">
                            <input class="spi-in" id="spi-in-pub" data-kind="publisher" type="text" placeholder="输入发行商名称，回车添加（支持分号分隔）" aria-label="发行商名称">
                        </div>
                    </div>
                    <div class="spi-fld">
                        <div class="spi-fld-hd">
                            <span>开发商</span>
                            <span class="spi-fld-n" id="spi-n-dev"></span>
                        </div>
                        <div class="spi-tags" id="spi-tags-dev">
                            <input class="spi-in" id="spi-in-dev" data-kind="developer" type="text" placeholder="输入开发商名称，回车添加（支持分号分隔）" aria-label="开发商名称">
                        </div>
                    </div>
                    <div class="spi-row">
                        <label class="spi-lab"><input type="checkbox" id="spi-opt-owned" checked>跳过已拥有</label>
                        <label class="spi-lab"><input type="checkbox" id="spi-opt-wish" checked>跳过愿望单</label>
                    </div>
                    <div class="spi-row">
                        <button class="spi-btn dim" data-act="here" type="button">本页填入</button>
                        <button class="spi-btn dim" data-act="undo" type="button" hidden>撤销上次</button>
                        <span class="grow"></span>
                        <button class="spi-btn" data-act="scan" type="button">扫描游戏</button>
                    </div>
                    <div class="stk-ignored-banner" id="spi-page" hidden>
                        <span>当前页面游戏已在忽略列表中</span>
                        <span class="grow"></span>
                        <button class="spi-btn dim sm" data-act="unignore-page" type="button">取消忽略此页</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="spi-view" id="spi-view-clean" role="tabpanel" aria-labelledby="spi-tab-clean" hidden>
            <div class="stk-status">
                <div class="spi-note" id="steam-result-summary" role="status">等待操作...</div>
                <div class="spi-bar" id="steam-clean-bar" role="progressbar" aria-label="批量清理进度" hidden><i></i></div>
            </div>
            <div class="stk-scroll" id="stk-scroll-clean">
                <div class="stk-ctx" id="stk-clean-ctx" hidden></div>

                <div class="stk-card stk-res-card" id="stk-clean-res-card" hidden>
                    <div class="stk-res-hd">
                        <span class="stk-res-title">清理结果</span>
                        <span class="grow"></span>
                        <button class="stk-link-btn" id="stk-clean-retry-fail" type="button" data-act="clean-retry-fail" hidden>重填失败项</button>
                        <button class="stk-res-close" type="button" data-act="clean-res-close" title="收起清理结果" aria-label="收起清理结果">×</button>
                    </div>
                    <div class="stk-clean-res-bar">
                        <div class="spi-filter" id="stk-clean-filter" style="margin:0" role="group" aria-label="清理结果筛选">
                            <button type="button" class="on" data-act="clean-filter" data-v="all" aria-pressed="true">全部</button>
                            <button type="button" data-act="clean-filter" data-v="success" aria-pressed="false">成功</button>
                            <button type="button" data-act="clean-filter" data-v="skipped" aria-pressed="false">跳过</button>
                            <button type="button" data-act="clean-filter" data-v="fail" aria-pressed="false">失败</button>
                        </div>
                    </div>
                    <div class="spi-table" id="steam-result-wrap">
                        <table>
                            <thead>
                                <tr>
                                    <th scope="col" style="width:92px">目标</th>
                                    <th scope="col" style="width:94px">类型</th>
                                    <th scope="col">结果</th>
                                </tr>
                            </thead>
                            <tbody id="steam-result-body"></tbody>
                        </table>
                    </div>
                </div>

                <div class="stk-card">
                    <div class="spi-fld">
                        <div class="spi-fld-hd">
                            <span>目标链接 / AppID</span>
                            <span class="spi-fld-n" id="spi-n-clean"></span>
                            <span class="stk-breakdown" id="stk-clean-breakdown"></span>
                            <span class="grow"></span>
                            <button class="stk-link-btn" id="stk-clean-add-here" type="button" data-act="clean-add-here" hidden>+ 填入本页</button>
                            <button class="stk-link-btn dim" id="stk-clean-clear-in" type="button" data-act="clean-clear-in" hidden>清空</button>
                        </div>
                        <textarea class="spi-area" id="steam-links-input" spellcheck="false" aria-label="目标链接列表" placeholder="每行一个，可混合粘贴：&#10;· 游戏 https://store.steampowered.com/app/220/&#10;· 鉴赏家 https://store.steampowered.com/curator/12345678/&#10;· 开发商/发行商 https://store.steampowered.com/developer/xxx&#10;· 群组 https://steamcommunity.com/groups/xxx&#10;也可直接填写纯数字（按 AppID 处理）"></textarea>
                    </div>
                    <div class="spi-row tight">
                        <label class="spi-lab"><input id="steam-unfollow-check" type="checkbox" checked>游戏同时取消「关注」</label>
                    </div>
                    <div class="spi-row">
                        <button class="spi-btn dim" id="steam-scan-ghost-btn" data-act="clean-scan" type="button" title="比对愿望单与已拥有游戏库，找出已购残留项">扫描幽灵残留</button>
                        <span class="grow"></span>
                        <button class="spi-btn danger" id="steam-clean-stop-btn" data-act="clean-stop" type="button" hidden>停止</button>
                        <button class="spi-btn pri" id="steam-clear-btn" data-act="clean-start" type="button">开始批量取消</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="spi-view" id="spi-view-task" role="tabpanel" aria-labelledby="spi-tab-task" hidden>
            <div class="stk-status">
                <div class="spi-note" id="stk-task-msg" role="status">等待操作...</div>
                <button class="spi-undo" id="stk-task-undo" data-act="task-undo" type="button" hidden>撤销</button>
                <div class="spi-bar" id="stk-task-bar" role="progressbar" aria-label="任务进度" hidden><i></i></div>
            </div>
            <div class="stk-scroll" id="stk-scroll-task">
                <div class="stk-ctx" id="stk-task-ctx" hidden></div>
                <div class="stk-ctx" id="stk-asf-banner" hidden></div>

                <div class="stk-card stk-res-card" id="stk-task-res-card" hidden>
                    <div class="stk-res-hd">
                        <span class="stk-res-title" id="stk-task-res-title">执行结果</span>
                        <span class="grow"></span>
                        <button class="stk-res-close" type="button" data-act="task-res-close" title="收起执行结果" aria-label="收起执行结果">×</button>
                    </div>
                    <div class="spi-filter" id="stk-task-res-filter" style="margin:0 0 6px" role="group" aria-label="任务执行结果筛选">
                        <button type="button" class="on" data-act="task-res-filter" data-v="all" aria-pressed="true">全部</button>
                        <button type="button" data-act="task-res-filter" data-v="success" aria-pressed="false">成功</button>
                        <button type="button" data-act="task-res-filter" data-v="skipped" aria-pressed="false">跳过</button>
                        <button type="button" data-act="task-res-filter" data-v="fail" aria-pressed="false">失败</button>
                    </div>
                    <div class="stk-task-res-list" id="stk-task-res-list"></div>
                </div>

                <div class="stk-card">
                    <div class="spi-fld">
                        <div class="spi-fld-hd">
                            <span>任务链接</span>
                            <span class="spi-fld-n" id="spi-n-task"></span>
                            <span class="grow"></span>
                            <button class="stk-link-btn" id="stk-task-add-here" type="button" data-act="task-add-here" hidden>+ 填入本页</button>
                            <button class="stk-link-btn dim" id="stk-task-clear-in" type="button" data-act="task-clear-in" hidden>清空</button>
                        </div>
                        <textarea class="spi-area short" id="stk-task-input" spellcheck="false" aria-label="任务链接" placeholder="每行一个 givee / gamesforfarm 任务链接&#10;在任务站页面打开面板会自动填入当前链接"></textarea>
                    </div>
                    <div class="spi-row">
                        <button class="spi-btn pri" data-act="task-capture" type="button" title="检测任务目标、补做未完成的 Steam 动作，然后存档">执行任务并存档</button>
                        <button class="spi-btn" data-act="task-clean" type="button" title="撤销到期任务对应的愿望单、关注与群组">清理到期</button>
                        <span class="grow"></span>
                        <button class="spi-btn danger" data-act="task-stop" type="button" hidden>停止</button>
                    </div>
                    <div class="stk-tip">
                        ${ICONS.info}
                        <span>执行时会补做加愿望单（自动归入指定类别）/ 关注 / 加群及 Demo 入库挂时长并存档；原本已加过的目标自动保护。速度、ASF 与导入导出可在「设置」页配置。</span>
                    </div>
                </div>

                <div class="spi-filter" id="stk-task-filter" role="group" aria-label="记录筛选">
                    <button type="button" class="on" data-act="task-filter" data-v="all" aria-pressed="true">全部</button>
                    <button type="button" data-act="task-filter" data-v="due" aria-pressed="false">可清理</button>
                    <button type="button" data-act="task-filter" data-v="wait" aria-pressed="false">等待中</button>
                    <span class="n" id="stk-task-sum"></span>
                </div>
                <div class="spi-recs" id="stk-task-recs"></div>
            </div>
        </div>

        <div class="spi-view" id="spi-view-settings" role="tabpanel" aria-labelledby="spi-tab-settings" hidden>
            <div class="stk-status">
                <div class="spi-note" id="stk-settings-msg" role="status">全局配置保存后跨站自动生效。</div>
            </div>
            <div class="stk-scroll" id="stk-scroll-settings">
                <div class="stk-card">
                    <div class="stk-set-hd">
                        <span class="stk-set-title">通用与任务设置</span>
                    </div>
                    <div class="stk-set-row">
                        <div class="stk-set-meta">
                            <div class="stk-set-name">全局请求速度</div>
                            <div class="stk-set-desc" id="stk-speed-desc">忽略 700ms · 清理 300ms · 任务 450ms</div>
                        </div>
                        <select class="spi-sel" id="spi-speed" aria-label="全局请求速度">
                            <option value="1200">慢速</option>
                            <option value="700" selected>标准</option>
                            <option value="350">快速</option>
                        </select>
                    </div>
                    <div class="stk-set-row">
                        <div class="stk-set-meta">
                            <label class="spi-lab" style="min-height:20px;font-weight:500">
                                <input type="checkbox" id="stk-wish-cat-on">
                                <span>任务愿望单自动归类</span>
                            </label>
                            <div class="stk-set-desc">开启后，任务新增愿望单自动放入该 Steam 类别（不存在则自动新建）</div>
                        </div>
                        <div style="display:inline-flex;align-items:center;gap:6px">
                            <input class="stk-asf-in" id="stk-wish-cat" type="text" style="width:104px" placeholder="抽奖" aria-label="任务愿望单类别">
                            <button class="spi-btn sm" data-act="wish-cat-save" type="button">保存</button>
                        </div>
                    </div>
                </div>

                <div class="stk-card">
                    <div class="stk-set-hd">
                        <span class="stk-set-title">ASF 挂时长配置</span>
                        <span class="stk-sec-badge" id="stk-asf-badge">未配置</span>
                    </div>
                    <div class="spi-hint">用于自动将 Demo 入库并挂满「任务需求时长 + 1 分钟」后自动停止（!resume）并提示；配置跨站共享。</div>
                    <div class="stk-asf-grid">
                        <div class="full">
                            <label class="stk-asf-lbl" for="stk-asf-url">IPC 地址</label>
                            <input class="stk-asf-in" id="stk-asf-url" type="text" spellcheck="false" placeholder="http://127.0.0.1:1242">
                        </div>
                        <div>
                            <label class="stk-asf-lbl" for="stk-asf-pass">IPC 密码</label>
                            <input class="stk-asf-in" id="stk-asf-pass" type="password" autocomplete="off" placeholder="留空表示无密码">
                        </div>
                        <div>
                            <label class="stk-asf-lbl" for="stk-asf-bot">Bot 名称</label>
                            <input class="stk-asf-in" id="stk-asf-bot" type="text" spellcheck="false" placeholder="留空默认 ASF">
                        </div>
                    </div>
                    <div class="spi-row">
                        <button class="spi-btn sm" data-act="asf-save" type="button">保存配置</button>
                        <button class="spi-btn dim sm" data-act="asf-test" type="button">测试连接</button>
                        <span class="grow"></span>
                    </div>
                </div>

                <div class="stk-card">
                    <div class="stk-set-hd">
                        <span class="stk-set-title">任务记录导入 / 备份</span>
                    </div>
                    <div class="spi-hint">历史任务页通常隐藏已完成任务内容，可用 JSON 回灌记录；导入仅写入本地记录库，不向 Steam 发请求。</div>
                    <textarea class="spi-json" id="stk-import-input" spellcheck="false" aria-label="导入 JSON" placeholder="粘贴导出的 JSON，或点击「选择文件」"></textarea>
                    <div class="spi-row">
                        <button class="spi-btn sm" data-act="task-import" type="button">导入 JSON</button>
                        <button class="spi-btn dim sm" data-act="task-file" type="button">选择文件</button>
                        <span class="grow"></span>
                        <button class="spi-btn dim sm" data-act="task-export" type="button">导出备份</button>
                        <button class="spi-btn dim sm" data-act="task-sample" type="button">下载样本</button>
                        <input type="file" id="stk-task-file" accept=".json,application/json" hidden>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>`;
        shadow.appendChild(panel);
        document.body.appendChild(host);

        ui = {
            host: host,
            shadow: shadow,
            panel: panel,
            shell: $('.stk-shell', shadow),
            fab: fab,
            fabLabel: $('#stk-fab-label', shadow),
            speedSel: $('#spi-speed', shadow),
            speedDesc: $('#stk-speed-desc', shadow),
            wishCatOn: $('#stk-wish-cat-on', shadow),
            wishCatIn: $('#stk-wish-cat', shadow),
            settingsMsg: $('#stk-settings-msg', shadow),
            dragHd: $('#stk-drag-hd', shadow),
            resetPosBtn: $('#stk-reset-pos', shadow),
            ctxPill: $('#stk-ctx-pill', shadow),
            tabs: $$('.spi-tab', shadow),
            tabNums: {
                ignore: $('#stk-tnum-ignore', shadow),
                clean: $('#stk-tnum-clean', shadow),
                task: $('#stk-tnum-task', shadow)
            },
            views: {
                ignore: $('#spi-view-ignore', shadow),
                clean: $('#spi-view-clean', shadow),
                task: $('#spi-view-task', shadow),
                settings: $('#spi-view-settings', shadow)
            },
            scrolls: {
                ignore: $('#stk-scroll-ignore', shadow),
                clean: $('#stk-scroll-clean', shadow),
                task: $('#stk-scroll-task', shadow),
                settings: $('#stk-scroll-settings', shadow)
            },
            ignoreCtx: $('#stk-ignore-ctx', shadow),
            ignoreResCard: $('#stk-ignore-res', shadow),
            ignoreFilter: $('#stk-ignore-filter', shadow),
            clearTagsBtn: $('#stk-clear-tags', shadow),
            inPub: $('#spi-in-pub', shadow),
            inDev: $('#spi-in-dev', shadow),
            tagsPub: $('#spi-tags-pub', shadow),
            tagsDev: $('#spi-tags-dev', shadow),
            nPub: $('#spi-n-pub', shadow),
            nDev: $('#spi-n-dev', shadow),
            sum: $('#spi-sum', shadow),
            list: $('#spi-list', shadow),
            ops: $('#spi-ops', shadow),
            bar: $('#spi-bar', shadow),
            barIn: $('#spi-bar i', shadow),
            msg: $('#spi-msg', shadow),
            btnIgnore: $('[data-act="ignore"]', shadow),
            btnStop: $('[data-act="stop"]', shadow),
            btnUndo: $('[data-act="undo"]', shadow),
            btnUnignore: $('[data-act="unignore-page"]', shadow),
            rowPage: $('#spi-page', shadow),
            btnScan: $('[data-act="scan"]', shadow),
            clean: {
                ctx: $('#stk-clean-ctx', shadow),
                input: $('#steam-links-input', shadow),
                check: $('#steam-unfollow-check', shadow),
                btnScan: $('#steam-scan-ghost-btn', shadow),
                btnClear: $('#steam-clear-btn', shadow),
                btnStop: $('#steam-clean-stop-btn', shadow),
                summary: $('#steam-result-summary', shadow),
                resCard: $('#stk-clean-res-card', shadow),
                filter: $('#stk-clean-filter', shadow),
                retryFail: $('#stk-clean-retry-fail', shadow),
                wrap: $('#steam-result-wrap', shadow),
                body: $('#steam-result-body', shadow),
                count: $('#spi-n-clean', shadow),
                breakdown: $('#stk-clean-breakdown', shadow),
                addHere: $('#stk-clean-add-here', shadow),
                clearIn: $('#stk-clean-clear-in', shadow),
                bar: $('#steam-clean-bar', shadow),
                barIn: $('#steam-clean-bar i', shadow)
            },
            task: {
                ctx: $('#stk-task-ctx', shadow),
                asfBanner: $('#stk-asf-banner', shadow),
                asfBd: $('#stk-asf-bd', shadow),
                asfBadge: $('#stk-asf-badge', shadow),
                asfUrl: $('#stk-asf-url', shadow),
                asfPass: $('#stk-asf-pass', shadow),
                asfBot: $('#stk-asf-bot', shadow),
                input: $('#stk-task-input', shadow),
                importInput: $('#stk-import-input', shadow),
                file: $('#stk-task-file', shadow),
                msg: $('#stk-task-msg', shadow),
                undoBtn: $('#stk-task-undo', shadow),
                recs: $('#stk-task-recs', shadow),
                resCard: $('#stk-task-res-card', shadow),
                resTitle: $('#stk-task-res-title', shadow),
                resFilter: $('#stk-task-res-filter', shadow),
                resList: $('#stk-task-res-list', shadow),
                count: $('#spi-n-task', shadow),
                addHere: $('#stk-task-add-here', shadow),
                clearIn: $('#stk-task-clear-in', shadow),
                sum: $('#stk-task-sum', shadow),
                filter: $('#stk-task-filter', shadow),
                toolsBd: $('#stk-tools-bd', shadow),
                bar: $('#stk-task-bar', shadow),
                barIn: $('#stk-task-bar i', shadow),
                btnCapture: $('[data-act="task-capture"]', shadow),
                btnClean: $('[data-act="task-clean"]', shadow),
                btnStop: $('[data-act="task-stop"]', shadow)
            },
            badge: $('#stk-badge', shadow),
            live: $('#stk-live', shadow)
        };

        shadow.addEventListener('click', onClick);
        shadow.addEventListener('change', onChange);
        shadow.addEventListener('keydown', onKeydown);
        shadow.addEventListener('input', onInput);
        applySavedSpeed();
        applySavedFabPos();
        bindFabDrag();
        bindDrag();
        window.addEventListener('resize', clampFloatingPositions);

        setTab(defaultTab());
        renderTags();
        refreshUndo();
        setCleanMsg('等待操作...', '');
        refreshPageContext(false);
        syncAsfCfgUI();
        renderTaskRecords();
        renderAsfBanner();
    }

    // --- 速度、拖拽与自适应布局 ---
    let fabJustDragged = false;
    let fabPosCache = null;

    function readSavedSpeed() {
        let raw = '';
        try {
            if (typeof GM_getValue === 'function') raw = String(GM_getValue(SPEED_KEY, '') || '');
        } catch (e) {}
        if (!raw) {
            try { raw = localStorage.getItem(SPEED_KEY) || ''; } catch (e) {}
        }
        return SPEED_PRESETS[raw] ? raw : '700';
    }

    function applySpeedPreset(key, persist) {
        const k = SPEED_PRESETS[String(key)] ? String(key) : '700';
        const p = SPEED_PRESETS[k];
        CFG.gap = p.gap;
        CFG.cleanGap = p.cleanGap;
        CFG.taskGap = p.taskGap;
        if (ui && ui.speedSel) ui.speedSel.value = k;
        if (ui && ui.speedDesc) {
            ui.speedDesc.textContent = '忽略 ' + p.gap + 'ms · 清理 ' + p.cleanGap + 'ms · 任务 ' + p.taskGap + 'ms';
        }
        if (persist) {
            try {
                if (typeof GM_setValue === 'function') GM_setValue(SPEED_KEY, k);
            } catch (e) {}
            try { localStorage.setItem(SPEED_KEY, k); } catch (e) {}
            settingsMsg('已切换全局速度为「' + p.label + '」（忽略 ' + p.gap + 'ms / 清理 ' + p.cleanGap + 'ms / 任务 ' + p.taskGap + 'ms）', 'good');
        }
    }

    function applySavedSpeed() {
        applySpeedPreset(readSavedSpeed(), false);
    }

    function syncPanelMaxHeight() {
        if (!ui || !ui.shell || !state.open) return;
        const vh = window.innerHeight || 768;
        const rect = ui.panel.getBoundingClientRect();
        const top = Number.isFinite(rect.top) && rect.top >= 0 ? rect.top : 76;
        const cap = Math.max(240, Math.min(680, Math.floor(vh - top - 16)));
        ui.shell.style.maxHeight = cap + 'px';
    }

    function readFabPos() {
        let raw = '';
        try {
            if (typeof GM_getValue === 'function') raw = String(GM_getValue(FAB_POS_KEY, '') || '');
        } catch (e) {}
        if (!raw) {
            try { raw = localStorage.getItem(FAB_POS_KEY) || ''; } catch (e) {}
        }
        if (!raw) return null;
        try {
            const p = JSON.parse(raw);
            if (!p || typeof p !== 'object') return null;
            if ((p.edge !== 'left' && p.edge !== 'right') || !Number.isFinite(p.offset) || !Number.isFinite(p.top)) return null;
            return p;
        } catch (e) {
            return null;
        }
    }

    function saveFabPos(pos) {
        fabPosCache = pos;
        const raw = pos ? JSON.stringify(pos) : '';
        try {
            if (typeof GM_setValue === 'function') { GM_setValue(FAB_POS_KEY, raw); return; }
        } catch (e) {}
        try {
            if (raw) localStorage.setItem(FAB_POS_KEY, raw);
            else localStorage.removeItem(FAB_POS_KEY);
        } catch (e) {}
    }

    function updateResetPosBtn() {
        if (ui && ui.resetPosBtn) {
            ui.resetPosBtn.hidden = !state.dragged && !fabPosCache;
        }
    }

    function applyFabPos(pos) {
        if (!ui || !ui.fab) return;
        if (!pos) {
            ui.fab.style.left = '';
            ui.fab.style.right = '';
            ui.fab.style.top = '';
            ui.fab.style.bottom = '';
            updateResetPosBtn();
            return;
        }
        const vw = window.innerWidth || 1024;
        const vh = window.innerHeight || 768;
        const rect = ui.fab.getBoundingClientRect();
        const w = rect.width || 156;
        const h = rect.height || 36;
        const offset = Math.min(Math.max(8, pos.offset), Math.max(8, vw - w - 8));
        const top = Math.min(Math.max(8, pos.top), Math.max(8, vh - h - 8));

        ui.fab.style.top = top + 'px';
        ui.fab.style.bottom = 'auto';
        if (pos.edge === 'left') {
            ui.fab.style.left = offset + 'px';
            ui.fab.style.right = 'auto';
        } else {
            ui.fab.style.right = offset + 'px';
            ui.fab.style.left = 'auto';
        }
        updateResetPosBtn();
    }

    function applySavedFabPos() {
        fabPosCache = readFabPos();
        if (fabPosCache) applyFabPos(fabPosCache);
        else updateResetPosBtn();
    }

    function syncPanelSideToFab() {
        if (!ui || !ui.panel || state.dragged) return;
        const vw = window.innerWidth || 1024;
        if (fabPosCache && fabPosCache.edge === 'left' && vw > 520) {
            ui.panel.style.left = '16px';
            ui.panel.style.right = 'auto';
            ui.panel.style.top = '76px';
            ui.panel.style.bottom = 'auto';
        } else {
            ui.panel.style.left = '';
            ui.panel.style.right = '';
            ui.panel.style.top = '';
            ui.panel.style.bottom = '';
        }
    }

    function clampFloatingPositions() {
        if (!ui) return;
        if (fabPosCache) applyFabPos(fabPosCache);
        if (state.dragged && state.open) {
            const rect = ui.panel.getBoundingClientRect();
            const vw = window.innerWidth || 1024;
            const vh = window.innerHeight || 768;
            const left = Math.min(Math.max(8, vw - Math.min(rect.width, vw - 16) - 8), Math.max(8, rect.left));
            const top = Math.min(Math.max(8, vh - 240), Math.max(8, rect.top));
            ui.panel.style.left = left + 'px';
            ui.panel.style.top = top + 'px';
        }
        syncPanelMaxHeight();
    }

    function bindFabDrag() {
        if (!ui || !ui.fab) return;
        let active = false;
        let moved = false;
        let startX = 0;
        let startY = 0;
        let origLeft = 0;
        let origTop = 0;
        let lastLeft = 0;
        let lastTop = 0;

        const pointOf = (e) => (e.touches && e.touches[0]) ? e.touches[0] : e;

        const onStart = (e) => {
            if (e.type === 'mousedown' && e.button !== 0) return;
            const p = pointOf(e);
            const rect = ui.fab.getBoundingClientRect();
            active = true;
            moved = false;
            startX = p.clientX;
            startY = p.clientY;
            origLeft = rect.left;
            origTop = rect.top;
            lastLeft = origLeft;
            lastTop = origTop;
            window.addEventListener('mousemove', onMove);
            window.addEventListener('mouseup', onEnd);
            window.addEventListener('touchmove', onMove, { passive: false });
            window.addEventListener('touchend', onEnd);
            window.addEventListener('touchcancel', onEnd);
        };

        const onMove = (e) => {
            if (!active) return;
            const p = pointOf(e);
            const dx = p.clientX - startX;
            const dy = p.clientY - startY;
            if (!moved && Math.hypot(dx, dy) < 5) return;
            if (e.cancelable) e.preventDefault();
            moved = true;
            ui.fab.classList.add('dragging');
            const rect = ui.fab.getBoundingClientRect();
            const vw = window.innerWidth || 1024;
            const vh = window.innerHeight || 768;
            const w = rect.width || 156;
            const h = rect.height || 36;
            lastLeft = Math.min(Math.max(8, vw - w - 8), Math.max(8, origLeft + dx));
            lastTop = Math.min(Math.max(8, vh - h - 8), Math.max(8, origTop + dy));
            ui.fab.style.left = lastLeft + 'px';
            ui.fab.style.top = lastTop + 'px';
            ui.fab.style.right = 'auto';
            ui.fab.style.bottom = 'auto';
        };

        const onEnd = () => {
            if (!active) return;
            active = false;
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseup', onEnd);
            window.removeEventListener('touchmove', onMove);
            window.removeEventListener('touchend', onEnd);
            window.removeEventListener('touchcancel', onEnd);
            ui.fab.classList.remove('dragging');
            if (moved) {
                fabJustDragged = true;
                setTimeout(() => { fabJustDragged = false; }, 220);
                const rect = ui.fab.getBoundingClientRect();
                const vw = window.innerWidth || 1024;
                const w = rect.width || 156;
                const onRight = lastLeft + w / 2 >= vw / 2;
                const pos = {
                    edge: onRight ? 'right' : 'left',
                    offset: Math.max(8, Math.round(onRight ? (vw - lastLeft - w) : lastLeft)),
                    top: Math.round(lastTop)
                };
                saveFabPos(pos);
                applyFabPos(pos);
            }
        };

        ui.fab.addEventListener('mousedown', onStart);
        ui.fab.addEventListener('touchstart', onStart, { passive: true });
    }

    function bindDrag() {
        if (!ui || !ui.dragHd) return;
        let dragging = false;
        let startX = 0;
        let startY = 0;
        let origLeft = 0;
        let origTop = 0;

        const clampPos = (left, top) => {
            const rect = ui.panel.getBoundingClientRect();
            const vw = window.innerWidth || 1024;
            const vh = window.innerHeight || 768;
            const maxLeft = Math.max(8, vw - Math.min(rect.width, vw - 16) - 8);
            const maxTop = Math.max(8, vh - 240);
            return {
                left: Math.min(maxLeft, Math.max(8, left)),
                top: Math.min(maxTop, Math.max(8, top))
            };
        };

        const onMove = (e) => {
            if (!dragging) return;
            const next = clampPos(origLeft + (e.clientX - startX), origTop + (e.clientY - startY));
            ui.panel.style.left = next.left + 'px';
            ui.panel.style.top = next.top + 'px';
            ui.panel.style.right = 'auto';
            ui.panel.style.bottom = 'auto';
            syncPanelMaxHeight();
        };

        const onUp = () => {
            if (!dragging) return;
            dragging = false;
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseup', onUp);
        };

        ui.dragHd.addEventListener('mousedown', (e) => {
            if (e.button !== 0 || e.target.closest('button')) return;
            const rect = ui.panel.getBoundingClientRect();
            dragging = true;
            state.dragged = true;
            startX = e.clientX;
            startY = e.clientY;
            origLeft = rect.left;
            origTop = rect.top;
            updateResetPosBtn();
            window.addEventListener('mousemove', onMove);
            window.addEventListener('mouseup', onUp);
        });

        ui.dragHd.addEventListener('dblclick', (e) => {
            if (e.target.closest('button')) return;
            resetPanelPos();
        });
    }

    function resetPanelPos() {
        if (!ui) return;
        state.dragged = false;
        saveFabPos(null);
        applyFabPos(null);
        ui.panel.style.left = '';
        ui.panel.style.top = '';
        ui.panel.style.right = '';
        ui.panel.style.bottom = '';
        if (ui.shell) ui.shell.style.maxHeight = '';
        updateResetPosBtn();
        syncPanelMaxHeight();
    }

    // --- 页面上下文感知 ---
    function detectPageMeta() {
        const href = location.href.split('#')[0];
        const taskSite = taskSiteOf(href);
        if (taskSite) {
            return {
                href: href,
                kind: 'task-site',
                site: taskSite,
                badge: TASK_SITE_LABEL[taskSite] + ' 任务页',
                shortTitle: formatTaskTitle(href, taskSite)
            };
        }
        const appid = appIdOfPage();
        if (appid) {
            return {
                href: href,
                kind: 'store-app',
                appid: appid,
                badge: '游戏页 #' + appid
            };
        }
        const bundle = bundleOfPage();
        if (bundle) {
            return {
                href: href,
                kind: 'store-bundle',
                bundle: bundle,
                badge: bundle.badge
            };
        }
        if (/\/wishlist(\/|$)/.test(location.pathname)) {
            return {
                href: href,
                kind: 'store-wishlist',
                badge: '愿望单页'
            };
        }
        const curatorId = curatorIdOfPage();
        if (curatorId) {
            return {
                href: href,
                kind: 'store-curator',
                curatorId: curatorId,
                badge: '鉴赏家 #' + curatorId
            };
        }
        const creator = creatorOfPage();
        if (creator) {
            return {
                href: href,
                kind: 'store-creator',
                creator: creator,
                badge: creator.label + ' · ' + creator.name
            };
        }
        if (/^\/search(\/|$)/.test(location.pathname)) {
            return {
                href: href,
                kind: 'store-search',
                badge: '商店列表页'
            };
        }
        return {
            href: href,
            kind: 'store-other',
            badge: 'Steam 商店'
        };
    }

    async function refreshPageContext(loadRemote) {
        if (!ui) return;
        const meta = detectPageMeta();
        const urlChanged = pageCtx.href !== meta.href;
        pageCtx.href = meta.href;
        pageCtx.kind = meta.kind;
        pageCtx.badge = meta.badge;
        pageCtx.meta = meta;

        if (ui.ctxPill) {
            ui.ctxPill.textContent = meta.badge;
            ui.ctxPill.title = meta.href;
        }

        if (urlChanged) {
            pageCtx.info = { publishers: [], developers: [] };
            pageCtx.infoHref = '';
        }

        renderCleanContext();
        renderTaskContext();
        renderIgnoreContext();

        if (loadRemote && (meta.kind === 'store-app' || meta.kind === 'store-bundle' || meta.kind === 'store-search' || meta.kind === 'store-creator')
            && pageCtx.infoHref !== meta.href && !pageCtx.loadingInfo) {
            pageCtx.loadingInfo = true;
            try {
                pageCtx.info = await pageInfo();
                pageCtx.infoHref = meta.href;
            } catch (e) {
                pageCtx.info = { publishers: [], developers: [] };
            } finally {
                pageCtx.loadingInfo = false;
            }
            renderIgnoreContext();
        }
    }

    function renderIgnoreContext() {
        if (!ui || !ui.ignoreCtx) return;
        const meta = pageCtx.meta || detectPageMeta();
        const pubs = pageCtx.info.publishers || [];
        const devs = pageCtx.info.developers || [];

        if (meta.kind !== 'store-app' && meta.kind !== 'store-bundle' && meta.kind !== 'store-search' && meta.kind !== 'store-creator') {
            ui.ignoreCtx.hidden = true;
            return;
        }
        if (!pubs.length && !devs.length && !pageCtx.loadingInfo) {
            ui.ignoreCtx.hidden = true;
            return;
        }

        ui.ignoreCtx.hidden = false;
        ui.ignoreCtx.textContent = '';

        const top = document.createElement('div');
        top.className = 'stk-ctx-top';
        const title = document.createElement('span');
        title.className = 'stk-ctx-title';
        title.textContent = meta.kind === 'store-search' ? '当前检索条件' : '本页识别到的厂商';
        top.appendChild(title);

        if (pageCtx.loadingInfo) {
            const sub = document.createElement('span');
            sub.className = 'stk-ctx-sub';
            sub.textContent = '读取中...';
            top.appendChild(sub);
        } else {
            const sub = document.createElement('span');
            sub.className = 'stk-ctx-sub';
            sub.textContent = '点击单独增减';
            top.appendChild(sub);

            const spacer = document.createElement('span');
            spacer.className = 'grow';
            top.appendChild(spacer);

            const quick = document.createElement('button');
            quick.type = 'button';
            quick.className = 'spi-btn sm';
            quick.textContent = '填入并扫描';
            quick.setAttribute('data-act', 'here-scan');
            top.appendChild(quick);
        }
        ui.ignoreCtx.appendChild(top);

        if (!pageCtx.loadingInfo) {
            const chips = document.createElement('div');
            chips.className = 'stk-ctx-chips';
            const addChip = (kind, name) => {
                const active = tagList(kind).indexOf(name) >= 0;
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'stk-qchip' + (active ? ' added' : '');
                btn.setAttribute('data-act', 'toggle-ctx-tag');
                btn.setAttribute('data-kind', kind);
                btn.setAttribute('data-v', name);
                btn.title = active ? '点击从条件移除' : '点击添加到条件';
                const tag = document.createElement('small');
                tag.textContent = kind === 'publisher' ? '发行' : '开发';
                btn.appendChild(tag);
                btn.appendChild(document.createTextNode((active ? '✓ ' : '+ ') + name));
                chips.appendChild(btn);
            };
            pubs.forEach((n) => addChip('publisher', n));
            devs.forEach((n) => addChip('developer', n));
            ui.ignoreCtx.appendChild(chips);
        }
    }

    function renderCleanContext() {
        if (!ui || !ui.clean.ctx) return;
        const meta = pageCtx.meta || detectPageMeta();
        const box = ui.clean.ctx;
        const canAddHere = meta.kind === 'store-app' || meta.kind === 'store-curator' || meta.kind === 'store-creator';
        if (ui.clean.addHere) ui.clean.addHere.hidden = !canAddHere;
        if (ui.clean.btnScan) {
            ui.clean.btnScan.classList.toggle('dim', meta.kind !== 'store-wishlist');
        }

        if (canAddHere) {
            box.hidden = false;
            box.className = 'stk-ctx';
            box.innerHTML = '';
            const top = document.createElement('div');
            top.className = 'stk-ctx-top';
            const title = document.createElement('span');
            title.className = 'stk-ctx-title';
            title.textContent = meta.kind === 'store-app'
                ? '当前游戏 AppID ' + meta.appid
                : (meta.kind === 'store-creator' && meta.creator
                    ? '当前' + meta.creator.label + '：' + meta.creator.name
                    : '当前鉴赏家 #' + meta.curatorId);
            top.appendChild(title);
            const spacer = document.createElement('span');
            spacer.className = 'grow';
            top.appendChild(spacer);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'spi-btn sm';
            btn.textContent = '+ 加入清理列表';
            btn.setAttribute('data-act', 'clean-add-here');
            top.appendChild(btn);
            box.appendChild(top);
            return;
        }

        box.hidden = true;
    }

    function renderTaskContext() {
        if (!ui || !ui.task.ctx) return;
        const meta = pageCtx.meta || detectPageMeta();
        const box = ui.task.ctx;
        const db = readTaskDb();
        const now = Date.now();
        const dueCount = db.records.filter((r) => {
            const at = cleanableAt(r);
            return at !== null && at <= now;
        }).length;

        if (ui.task.addHere) ui.task.addHere.hidden = meta.kind !== 'task-site';

        if (meta.kind === 'task-site') {
            const existing = db.records.find((r) => r.taskUrl === meta.href);
            box.hidden = false;
            box.className = 'stk-ctx' + (existing && taskRecStatus(existing, now).due ? ' due-alert' : '');
            box.innerHTML = '';
            const top = document.createElement('div');
            top.className = 'stk-ctx-top';

            const tag = document.createElement('span');
            tag.className = 'stk-site-tag ' + meta.site;
            tag.textContent = TASK_SITE_LABEL[meta.site];
            top.appendChild(tag);

            const title = document.createElement('span');
            title.className = 'stk-ctx-title';
            title.textContent = meta.shortTitle;
            top.appendChild(title);

            const pill = document.createElement('span');
            if (existing) {
                const st = taskRecStatus(existing, now);
                pill.className = 'spi-pill ' + st.cls;
                pill.textContent = '已存档 · ' + st.text;
            } else {
                pill.className = 'spi-pill';
                pill.textContent = '未存档';
            }
            top.appendChild(pill);

            const spacer = document.createElement('span');
            spacer.className = 'grow';
            top.appendChild(spacer);

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'spi-btn sm';
            btn.textContent = '填入此页';
            btn.setAttribute('data-act', 'task-add-here');
            top.appendChild(btn);
            box.appendChild(top);

            if (!asfConfigured()) {
                const liveHtml = document.documentElement ? document.documentElement.outerHTML : '';
                const preview = liveHtml ? parseTaskPage(liveHtml, meta.href, now) : null;
                const hasPlayInPage = !!(preview && (
                    preview.targets.some((t) => t.type === 'app' && Array.isArray(t.actions) && t.actions.indexOf('playtime') >= 0)
                    || (preview.pendingRedirects || []).some((p) => Array.isArray(p.actions) && p.actions.indexOf('playtime') >= 0)
                ));
                if (hasPlayInPage) {
                    const warn = document.createElement('div');
                    warn.className = 'stk-ignored-banner';
                    warn.style.marginTop = '7px';
                    const wt = document.createElement('span');
                    wt.textContent = '检测到本页包含挂时长 / Demo 任务，尚未配置 ASF IPC';
                    warn.appendChild(wt);
                    const wsp = document.createElement('span');
                    wsp.className = 'grow';
                    warn.appendChild(wsp);
                    const goBtn = document.createElement('button');
                    goBtn.type = 'button';
                    goBtn.className = 'spi-btn sm';
                    goBtn.textContent = '去设置 ASF';
                    goBtn.setAttribute('data-act', 'asf-go-settings');
                    warn.appendChild(goBtn);
                    box.appendChild(warn);
                }
            }
            return;
        }

        if (dueCount > 0) {
            box.hidden = false;
            box.className = 'stk-ctx due-alert';
            box.innerHTML = '';
            const top = document.createElement('div');
            top.className = 'stk-ctx-top';
            const title = document.createElement('span');
            title.className = 'stk-ctx-title';
            title.textContent = '有 ' + dueCount + ' 条到期任务可清理';
            top.appendChild(title);
            const spacer = document.createElement('span');
            spacer.className = 'grow';
            top.appendChild(spacer);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'spi-btn pri sm';
            btn.textContent = '立即清理到期';
            btn.setAttribute('data-act', 'task-clean');
            top.appendChild(btn);
            box.appendChild(top);
            return;
        }

        box.hidden = true;
    }

    // --- 通用 UI 控制 ---
    function setTab(name) {
        if (!ui) return;
        if (TAB_ORDER.indexOf(name) < 0) name = 'ignore';
        state.tab = name;
        ui.tabs.forEach((t) => {
            const on = t.getAttribute('data-tab') === name;
            t.classList.toggle('on', on);
            t.setAttribute('aria-selected', on ? 'true' : 'false');
            t.tabIndex = on ? 0 : -1;
        });
        TAB_ORDER.forEach((k) => { ui.views[k].hidden = k !== name; });
        if (state.open) {
            if (name === 'ignore') checkPageIgnored();
            if (name === 'task' && !ui.task.input.value.trim() && taskSiteOf(location.href)) {
                ui.task.input.value = location.href.split('#')[0];
                updateTaskInputMeta();
            }
        }
    }

    function say(text, kind) {
        if (!ui) return;
        ui.msg.textContent = text || '';
        ui.msg.className = 'spi-msg' + (kind ? ' ' + kind : '');
    }

    function setCleanMsg(text, kind) {
        if (!ui) return;
        const el = ui.clean.summary;
        el.textContent = text || '';
        el.className = 'spi-note' + (kind ? ' ' + kind : '');
    }

    function settingsMsg(text, kind) {
        if (!ui || !ui.settingsMsg) return;
        ui.settingsMsg.textContent = text || '';
        ui.settingsMsg.title = '';
        ui.settingsMsg.className = 'spi-note' + (kind ? ' ' + kind : '');
        ui.settingsMsg.setAttribute('role', kind === 'bad' ? 'alert' : 'status');
    }

    function setBusy(on, owner) {
        state.busy = on;
        state.owner = on ? owner : '';
        ui.btnScan.disabled = on;
        ui.btnIgnore.disabled = on;
        ui.btnStop.hidden = !on || owner !== 'ignore';
        ui.inPub.disabled = on;
        ui.inDev.disabled = on;
        ui.clean.btnScan.disabled = on;
        ui.clean.btnClear.disabled = on;
        ui.clean.btnStop.hidden = !on || owner !== 'clean';
        ui.task.btnCapture.disabled = on;
        ui.task.btnClean.disabled = on;
        ui.task.btnStop.hidden = !on || owner !== 'task';
        ui.panel.classList.toggle('spi-lock', on);
        ui.fab.classList.toggle('busy', on);
        if (ui.fabLabel) {
            ui.fabLabel.textContent = on ? 'Steam 整理助手 · 运行中' : 'Steam 整理助手';
        }
    }

    function progress(done, total) {
        ui.bar.hidden = total <= 0;
        ui.bar.setAttribute('aria-valuenow', String(done));
        ui.bar.setAttribute('aria-valuemax', String(total));
        ui.barIn.style.width = total ? Math.min(100, (done / total) * 100).toFixed(1) + '%' : '0';
    }

    function cleanProgress(done, total) {
        ui.clean.bar.hidden = total <= 0;
        ui.clean.bar.setAttribute('aria-valuenow', String(done));
        ui.clean.bar.setAttribute('aria-valuemax', String(total));
        ui.clean.barIn.style.width = total ? Math.min(100, (done / total) * 100).toFixed(1) + '%' : '0';
    }

    function taskProgress(done, total) {
        ui.task.bar.hidden = total <= 0;
        ui.task.bar.setAttribute('aria-valuenow', String(done));
        ui.task.bar.setAttribute('aria-valuemax', String(total));
        ui.task.barIn.style.width = total ? Math.min(100, (done / total) * 100).toFixed(1) + '%' : '0';
    }

    function refreshUndo() {
        const b = lastBatch();
        ui.btnUndo.hidden = !b;
        if (b) ui.btnUndo.textContent = '撤销上次（' + b.ids.length + ' 款）';
    }

    function renderTags() {
        ['publisher', 'developer'].forEach((kind) => {
            const box = kind === 'publisher' ? ui.tagsPub : ui.tagsDev;
            const input = kind === 'publisher' ? ui.inPub : ui.inDev;
            const cnt = kind === 'publisher' ? ui.nPub : ui.nDev;
            const arr = tagList(kind);
            $$('.spi-chip', box).forEach((n) => n.remove());
            arr.forEach((name) => {
                const chip = document.createElement('span');
                chip.className = 'spi-chip';
                const label = document.createElement('em');
                label.textContent = name;
                label.title = name;
                const x = document.createElement('button');
                x.type = 'button';
                x.className = 'spi-chip-x';
                x.textContent = '×';
                x.setAttribute('aria-label', '移除 ' + name);
                x.setAttribute('data-del', kind);
                x.setAttribute('data-v', name);
                chip.appendChild(label);
                chip.appendChild(x);
                box.insertBefore(chip, input);
            });
            cnt.textContent = arr.length ? String(arr.length) : '';
        });
        if (ui.clearTagsBtn) ui.clearTagsBtn.hidden = allTags().length === 0;
        renderIgnoreContext();
    }

    function commitPendingInputs() {
        let added = 0;
        if (ui && ui.inPub && ui.inPub.value.trim()) {
            added += addTags('publisher', splitNames(ui.inPub.value));
            ui.inPub.value = '';
        }
        if (ui && ui.inDev && ui.inDev.value.trim()) {
            added += addTags('developer', splitNames(ui.inDev.value));
            ui.inDev.value = '';
        }
        if (added) renderTags();
        return added;
    }

    function updateCleanInputMeta() {
        if (!ui) return;
        const val = ui.clean.input.value;
        const list = parseTargets(val);
        ui.clean.count.textContent = list.length ? String(list.length) : '';
        if (ui.tabNums.clean) {
            ui.tabNums.clean.textContent = list.length ? String(list.length) : '';
            ui.tabNums.clean.classList.toggle('on', list.length > 0);
        }
        if (ui.clean.clearIn) ui.clean.clearIn.hidden = !val.trim();
        if (ui.clean.breakdown) {
            ui.clean.breakdown.textContent = '';
            if (list.length) {
                const c = { app: 0, curator: 0, creator: 0, group: 0 };
                list.forEach((t) => { if (c[t.type] != null) c[t.type]++; });
                ['app', 'curator', 'creator', 'group'].forEach((k) => {
                    if (!c[k]) return;
                    const pill = document.createElement('span');
                    pill.className = 'stk-mini-pill';
                    pill.textContent = TYPE_LABEL[k] + ' ' + c[k];
                    ui.clean.breakdown.appendChild(pill);
                });
            }
        }
    }

    function updateTaskInputMeta() {
        if (!ui) return;
        const val = ui.task.input.value;
        const n = taskUrlsOf(val).length;
        ui.task.count.textContent = n ? String(n) : '';
        if (ui.task.clearIn) ui.task.clearIn.hidden = !val.trim();
    }

    // --- 事件交互 ---
    function onKeydown(e) {
        const t = e.target;
        if (t && t.classList && t.classList.contains('spi-tab')
            && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
            e.preventDefault();
            const i = TAB_ORDER.indexOf(t.getAttribute('data-tab'));
            const step = e.key === 'ArrowRight' ? 1 : -1;
            setTab(TAB_ORDER[(i + step + TAB_ORDER.length) % TAB_ORDER.length]);
            const next = $('#spi-tab-' + state.tab, ui.shadow);
            if (next) next.focus();
            return;
        }
        if (e.key === 'Escape' && state.open && !state.busy) return toggle();
        if (!t || !t.classList || !t.classList.contains('spi-in')) return;
        const input = t;
        const kind = input.getAttribute('data-kind') || 'publisher';
        if (e.key === 'Enter') {
            e.preventDefault();
            const n = addTags(kind, splitNames(input.value));
            input.value = '';
            renderTags();
            if (n && state.scanned) say('已修改条件，重新扫描后生效', '');
            return;
        }
        if (e.key === 'Backspace' && !input.value) {
            const arr = tagList(kind);
            if (arr.length) {
                e.preventDefault();
                arr.pop();
                renderTags();
                if (state.scanned) say('已修改条件，重新扫描后生效', '');
            }
        }
    }

    function onInput(e) {
        if (!e.target) return;
        if (e.target.id === 'steam-links-input') {
            updateCleanInputMeta();
        } else if (e.target.id === 'stk-task-input') {
            updateTaskInputMeta();
        }
    }

    function onClick(e) {
        if (!ui.shadow.contains(e.target)) return;

        const del = e.target.closest('[data-del]');
        if (del) {
            if (state.busy) return;
            removeTag(del.getAttribute('data-del'), del.getAttribute('data-v'));
            return;
        }
        const box = e.target.closest('.spi-tags');
        if (box && e.target === box) {
            const input = $('.spi-in', box);
            if (input && !input.disabled) input.focus();
            return;
        }
        const t = e.target.closest('[data-act]');
        if (!t) return;
        const act = t.getAttribute('data-act');

        if (act === 'toggle') {
            if (fabJustDragged && t === ui.fab) {
                fabJustDragged = false;
                return;
            }
            return toggle();
        }
        if (act === 'reset-pos') return resetPanelPos();
        if (act === 'tab') return setTab(t.getAttribute('data-tab'));

        if (act === 'here') return fillHere();
        if (act === 'here-scan') return fillHereAndScan();
        if (act === 'clear-tags') return clearAllTags();
        if (act === 'toggle-ctx-tag') return toggleCtxTag(t.getAttribute('data-kind'), t.getAttribute('data-v'));
        if (act === 'ignore-filter') return setIgnoreFilter(t.getAttribute('data-v'));
        if (act === 'ignore-res-close') { if (ui.ignoreResCard) ui.ignoreResCard.hidden = true; return; }
        if (act === 'scan') return doScan();
        if (act === 'ignore') return doIgnore();
        if (act === 'stop') return stopRun();
        if (act === 'undo') return doUndo();
        if (act === 'unignore-page') return doUnignorePage();

        if (act === 'clean-add-here') return cleanAddCurrentPage();
        if (act === 'clean-clear-in') return cleanClearInput();
        if (act === 'clean-filter') return setCleanFilter(t.getAttribute('data-v'));
        if (act === 'clean-res-close') { if (ui.clean.resCard) ui.clean.resCard.hidden = true; return; }
        if (act === 'clean-retry-fail') return refillFailedCleanTargets();
        if (act === 'clean-scan') return scanGhosts();
        if (act === 'clean-start') return doClean();
        if (act === 'clean-stop') return stopClean();

        if (act === 'task-add-here') return taskAddCurrentPage();
        if (act === 'task-clear-in') return taskClearInput();
        if (act === 'task-tools') return toggleTaskTools();
        if (act === 'task-filter') return setTaskFilter(t.getAttribute('data-v'));
        if (act === 'task-res-filter') return setTaskResFilter(t.getAttribute('data-v'));
        if (act === 'task-res-close') { if (ui.task.resCard) ui.task.resCard.hidden = true; return; }
        if (act === 'task-detail') return toggleTaskDetail(t.getAttribute('data-url'));
        if (act === 'task-import') return taskImport(ui.task.importInput.value);
        if (act === 'task-file') return ui.task.file.click();
        if (act === 'task-export') return taskExport();
        if (act === 'task-sample') return taskSample();
        if (act === 'task-capture') return taskCapture();
        if (act === 'task-clean') return taskClean();
        if (act === 'task-clean-one') return taskClean(t.getAttribute('data-url'));
        if (act === 'task-stop') return taskStop();
        if (act === 'task-del') return taskDelete(t.getAttribute('data-url'));
        if (act === 'task-mark-done') return taskMarkDone(t.getAttribute('data-url'));
        if (act === 'task-undo') return taskUndo();
        if (act === 'task-more') return taskMore();
        if (act === 'asf-toggle') return toggleAsfPanel();
        if (act === 'asf-save') return saveAsfPanel();
        if (act === 'asf-test') return testAsfPanel();
        if (act === 'asf-stop') return stopAsfIdle(true);
        if (act === 'asf-dismiss') return dismissAsfBanner();
        if (act === 'asf-go-settings') return openAsfSettings();
        if (act === 'wish-cat-save') return saveWishCatPanel();
        if (act === 'asf-play-one') return startPlayTargetFromCard(t.getAttribute('data-url'), t.getAttribute('data-id'));
        if (act === 'asf-mark-played') return markPlayDoneFromCard(t.getAttribute('data-url'), t.getAttribute('data-id'));
        if (act === 'asf-remove-demo') return removeDemoFromCard(t.getAttribute('data-url'), t.getAttribute('data-id'));
    }

    function removeTag(kind, name) {
        const arr = tagList(kind);
        const i = arr.indexOf(name);
        if (i >= 0) arr.splice(i, 1);
        renderTags();
        if (state.scanned) say('已修改条件，重新扫描后生效', '');
    }

    function toggleCtxTag(kind, name) {
        if (state.busy || !name) return;
        const arr = tagList(kind);
        if (arr.indexOf(name) >= 0) {
            removeTag(kind, name);
        } else {
            addTags(kind, [name]);
            renderTags();
            if (state.scanned) say('已修改条件，重新扫描后生效', '');
        }
    }

    function clearAllTags() {
        if (state.busy) return;
        state.tags.publisher = [];
        state.tags.developer = [];
        if (ui.inPub) ui.inPub.value = '';
        if (ui.inDev) ui.inDev.value = '';
        renderTags();
        if (state.scanned) say('已清空条件', '');
    }

    async function fillHereAndScan() {
        if (state.busy) return;
        await fillHere(true);
        if (allTags().length) doScan();
        else say('本页没有可识别的发行商或开发商信息', 'bad');
    }

    function cleanAddCurrentPage() {
        const meta = pageCtx.meta || detectPageMeta();
        let line = '';
        if (meta.kind === 'store-app') line = 'https://store.steampowered.com/app/' + meta.appid + '/';
        else if (meta.kind === 'store-curator') line = 'https://store.steampowered.com/curator/' + meta.curatorId + '/';
        else if (meta.kind === 'store-creator' && meta.creator) line = meta.creator.url;
        if (!line) return;
        const cur = ui.clean.input.value.trim();
        if (cur.indexOf(line) < 0) {
            ui.clean.input.value = cur ? cur + '\n' + line : line;
            updateCleanInputMeta();
            setCleanMsg('已将当前页面加入清理列表', 'good');
        } else {
            setCleanMsg('当前页面已在列表中', '');
        }
    }

    function cleanClearInput() {
        if (state.busy) return;
        ui.clean.input.value = '';
        updateCleanInputMeta();
    }

    function taskAddCurrentPage() {
        const url = location.href.split('#')[0];
        if (!taskSiteOf(url)) return;
        const cur = ui.task.input.value.trim();
        if (taskUrlsOf(cur).indexOf(url) < 0) {
            ui.task.input.value = cur ? cur + '\n' + url : url;
            updateTaskInputMeta();
            taskMsg('已填入当前任务页面链接', 'good');
        } else {
            taskMsg('当前任务链接已在输入框中', '');
        }
    }

    function taskClearInput() {
        if (state.busy) return;
        ui.task.input.value = '';
        updateTaskInputMeta();
    }

    function onChange(e) {
        if (e.target.id === 'spi-opt-owned') state.opt.owned = e.target.checked;
        if (e.target.id === 'spi-opt-wish') state.opt.wish = e.target.checked;
        if (e.target.id === 'spi-speed') applySpeedPreset(e.target.value, true);
        if (e.target.id === 'stk-wish-cat-on') {
            const on = writeWishCatEnabled(e.target.checked);
            if (ui && ui.wishCatIn) ui.wishCatIn.disabled = !on;
            settingsMsg(on ? '已开启任务愿望单自动归类（目标类别：「' + readWishCat() + '」）' : '已关闭任务愿望单自动归类', 'good');
        }
        if (e.target.id === 'spi-opt-owned' || e.target.id === 'spi-opt-wish') renderRows();
        if (e.target.id === 'stk-task-file') {
            const f = e.target.files && e.target.files[0];
            if (f) {
                const reader = new FileReader();
                reader.onload = () => taskImport(String(reader.result || ''));
                reader.onerror = () => taskMsg('文件读取失败', 'bad');
                reader.readAsText(f, 'utf-8');
                e.target.value = '';
            }
        }
    }

    function toggle() {
        state.open = !state.open;
        if (state.open) syncPanelSideToFab();
        ui.panel.style.display = state.open ? 'block' : 'none';
        ui.fab.hidden = state.open;
        ui.fab.setAttribute('aria-expanded', state.open ? 'true' : 'false');
        ui.fab.classList.toggle('on', state.open);
        if (state.open) {
            syncPanelMaxHeight();
            refreshPageContext(true);
            if (!allTags().length && state.tab === 'ignore') fillHere(true);
            if (state.tab === 'ignore') checkPageIgnored();
            if (state.tab === 'task' && !ui.task.input.value.trim() && taskSiteOf(location.href)) {
                ui.task.input.value = location.href.split('#')[0];
                updateTaskInputMeta();
            }
        } else if (ui.fab && typeof ui.fab.focus === 'function') {
            ui.fab.focus();
        }
    }

    // --- 批量忽略流程 ---
    async function checkPageIgnored() {
        const id = appIdOfPage();
        if (!id || !sessionId()) {
            ui.rowPage.hidden = true;
            return;
        }
        try {
            if (!state.profile || Date.now() - profileAt > 60000) {
                state.profile = await getUserProfile();
                profileAt = Date.now();
            }
        } catch (e) {
            ui.rowPage.hidden = true;
            return;
        }
        ui.rowPage.hidden = !state.profile.ignored.has(Number(id));
    }

    async function doUnignorePage() {
        const id = appIdOfPage();
        if (!id) return;
        ui.btnUnignore.disabled = true;
        const res = await setIgnore(id, true);
        ui.btnUnignore.disabled = false;
        if (res.ok) {
            ui.rowPage.hidden = true;
            if (state.profile) state.profile.ignored.delete(Number(id));
            if (state.scanned) renderRows();
        }
        say(res.ok ? '已取消忽略' : '取消失败 HTTP ' + res.status, res.ok ? 'good' : 'bad');
    }

    async function fillHere(silent) {
        let info = { publishers: [], developers: [] };
        try {
            info = await pageInfo();
            pageCtx.info = info;
            pageCtx.infoHref = location.href.split('#')[0];
        } catch (e) {}
        const a = addTags('publisher', info.publishers);
        const b = addTags('developer', info.developers);
        renderTags();
        if (silent === true) return;
        if (a + b > 0) {
            say('已添加 ' + (a + b) + ' 个（发行商 ' + a + ' · 开发商 ' + b + '）', 'good');
        } else if (!info.publishers.length && !info.developers.length) {
            say('本页没有发行商信息', 'bad');
        } else {
            say('这些名称已在列表中');
        }
    }

    function classify() {
        const p = state.profile || { ignored: new Set(), owned: new Set(), wishlist: new Set() };
        state.rows.forEach((r) => {
            if (p.ignored.has(r.appid)) r.tag = 'ignored';
            else if (state.opt.owned && p.owned.has(r.appid)) r.tag = 'owned';
            else if (state.opt.wish && p.wishlist.has(r.appid)) r.tag = 'wish';
            else r.tag = '';
        });
    }

    function counts() {
        const c = { all: state.rows.length, ignored: 0, owned: 0, wish: 0, todo: 0 };
        state.rows.forEach((r) => {
            if (r.tag === 'ignored') c.ignored++;
            else if (r.tag === 'owned') c.owned++;
            else if (r.tag === 'wish') c.wish++;
            else c.todo++;
        });
        return c;
    }

    function setIgnoreFilter(v) {
        if (['all', 'todo', 'ignored', 'owned', 'wish'].indexOf(v) < 0) v = 'all';
        state.rowFilter = v;
        if (ui && ui.ignoreFilter) {
            $$('[data-act="ignore-filter"]', ui.ignoreFilter).forEach((b) => {
                const on = b.getAttribute('data-v') === v;
                b.classList.toggle('on', on);
                b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
        }
        if (state.scanned) renderRows();
    }

    function renderRows() {
        classify();
        const c = counts();
        if (ui.ignoreResCard) ui.ignoreResCard.hidden = false;
        ui.sum.hidden = false;
        ui.sum.innerHTML =
            '<span>共 <b>' + num(c.all) + '</b> 款</span>'
            + '<span class="hi">待忽略 <b>' + num(c.todo) + '</b></span>'
            + '<span>已忽略 <b>' + num(c.ignored) + '</b></span>'
            + '<span>已拥有 <b>' + num(c.owned) + '</b></span>'
            + '<span>愿望单 <b>' + num(c.wish) + '</b></span>';
        ui.ops.hidden = false;
        ui.btnIgnore.textContent = '忽略 ' + num(c.todo) + ' 款';
        ui.btnIgnore.disabled = c.todo === 0 || state.busy;

        if (ui.tabNums.ignore) {
            ui.tabNums.ignore.textContent = c.todo ? String(c.todo) : '';
            ui.tabNums.ignore.classList.toggle('on', c.todo > 0);
        }
        if (ui.ignoreFilter) {
            const ilabels = {
                all: '全部 ' + c.all,
                todo: '待忽略' + (c.todo ? ' ' + c.todo : ''),
                ignored: '已忽略' + (c.ignored ? ' ' + c.ignored : ''),
                owned: '已拥有' + (c.owned ? ' ' + c.owned : ''),
                wish: '愿望单' + (c.wish ? ' ' + c.wish : '')
            };
            $$('[data-act="ignore-filter"]', ui.ignoreFilter).forEach((b) => {
                const k = b.getAttribute('data-v');
                if (ilabels[k]) b.textContent = ilabels[k];
            });
        }

        const filtered = state.rows.filter((r) => {
            if (state.rowFilter === 'all') return true;
            if (state.rowFilter === 'todo') return !r.tag;
            return r.tag === state.rowFilter;
        });

        const shown = filtered.slice(0, CFG.listMax);
        const html = shown
            .map((r) => {
                const tag = r.tag ? '<span class="spi-tag ' + r.tag + '">' + TAG_TEXT[r.tag] + '</span>' : '';
                return (
                    '<div class="spi-item">'
                    + '<a class="n" href="https://store.steampowered.com/app/' + r.appid + '/" target="_blank" rel="noopener noreferrer" title="' + esc(r.name) + '">'
                    + esc(r.name) + '</a>' + tag + '<span class="i">' + r.appid + '</span></div>'
                );
            })
            .join('');
        ui.list.innerHTML = html || '<div class="spi-item"><span class="n" style="color:var(--stk-text-dim)">当前筛选下没有结果</span></div>';
        ui.list.hidden = false;
    }

    async function doScan() {
        if (state.busy) return;
        commitPendingInputs();
        const jobs = [];
        state.tags.publisher.forEach((name) => jobs.push({ name: name, kind: 'publisher' }));
        state.tags.developer.forEach((name) => jobs.push({ name: name, kind: 'developer' }));
        if (!jobs.length) return say('先添加发行商或开发商', 'bad');
        if (!sessionId()) return say('未登录 Steam，无法读取账号数据', 'bad');

        state.stop = false;
        state.scanned = false;
        state.rows = [];
        if (ui.ignoreResCard) ui.ignoreResCard.hidden = true;
        ui.list.hidden = true;
        ui.sum.hidden = true;
        ui.ops.hidden = true;
        setBusy(true, 'ignore');
        say('读取账号数据…');

        try {
            state.profile = await getUserProfile();
            profileAt = Date.now();
        } catch (e) {
            setBusy(false, 'ignore');
            return say(e.message, 'bad');
        }

        const map = new Map();
        try {
            for (let ji = 0; ji < jobs.length; ji++) {
                const name = jobs[ji].name;
                const kind = jobs[ji].kind;
                let start = 0;
                let total = 0;
                for (let page = 0; page < CFG.maxPages; page++) {
                    if (state.stop) throw err('已停止', 'stop');
                    say('扫描 ' + name + ' · ' + (kind === 'publisher' ? '发行商' : '开发商')
                        + ' 第 ' + (page + 1) + ' 页 · 已 ' + map.size + ' 款');
                    const res = await searchPage(name, kind, start);
                    total = total || res.total;
                    if (!res.items.length) break;
                    res.items.forEach((it) => {
                        if (!map.has(it.appid)) map.set(it.appid, it);
                    });
                    if (total > 0 && start + CFG.pageSize >= total) break;
                    start += CFG.pageSize;
                    await sleep(180);
                }
            }
        } catch (e) {
            state.rows = Array.from(map.values());
            state.scanned = true;
            setBusy(false, 'ignore');
            if (state.rows.length) renderRows();
            return say(e.stage === 'stop' ? '已停止' : '扫描中断：' + e.message, 'bad');
        }

        state.rows = Array.from(map.values());
        state.scanned = true;
        setBusy(false, 'ignore');
        renderRows();
        if (ui.scrolls && ui.scrolls.ignore) ui.scrolls.ignore.scrollTop = 0;
        const c = counts();
        say(c.all ? '扫描完成 · 共 ' + num(c.all) + ' 款' : '没有匹配的游戏，检查名称是否与商店完全一致', c.all ? 'good' : 'bad');
        refreshUndo();
    }

    function stopRun() {
        state.stop = true;
        say('正在停止…');
    }

    async function doIgnore() {
        if (state.busy) return;
        const todo = state.rows.filter((r) => !r.tag);
        if (!todo.length) return say('没有待忽略的游戏', 'bad');

        const ok = await confirmBox('忽略 ' + num(todo.length) + ' 款游戏？\n已拥有 / 愿望单的已按设置跳过，可用「撤销上次」恢复。');
        if (!ok) return;

        state.stop = false;
        setBusy(true, 'ignore');
        ui.btnIgnore.disabled = true;
        ui.bar.hidden = false;
        progress(0, todo.length);

        const done = [];
        const batch = { at: Date.now(), ids: done, names: allTags(), undone: false };
        let fail = 0;
        let lastErr = '';

        for (let i = 0; i < todo.length; i++) {
            if (state.stop) break;
            const r = todo[i];
            say('忽略中 ' + (i + 1) + '/' + todo.length + ' · ' + r.name);
            let res = null;
            try {
                res = await setIgnore(r.appid, false);
            } catch (e) {
                res = { ok: false, status: 0, text: e.message };
            }
            if (res.ok) {
                done.push(r.appid);
                r.tag = 'ignored';
                upsertBatch(batch);
            } else {
                fail++;
                lastErr = 'HTTP ' + res.status + ' ' + res.text;
                if (res.status === 401 || res.status === 403) {
                    state.stop = true;
                    lastErr = '登录已失效（HTTP ' + res.status + '）';
                } else if (res.status === 429) {
                    state.stop = true;
                    lastErr = '被限流（HTTP 429），降低频率后重试';
                }
            }
            progress(i + 1, todo.length);
            if (i + 1 < todo.length) await sleep(CFG.gap);
        }

        setBusy(false, 'ignore');
        renderRows();
        refreshUndo();
        if (!done.length) dropBatch(batch);

        say('回读校验…');
        let verified = -1;
        try {
            const p = await getUserProfile();
            verified = done.filter((id) => p.ignored.has(id)).length;
            state.profile = p;
            profileAt = Date.now();
        } catch (e) {}

        const tail = verified >= 0 ? ' · 确认 ' + verified : '';
        if (fail) {
            say('已忽略 ' + num(done.length) + ' 款 · 失败 ' + num(fail) + tail + (lastErr ? ' · ' + lastErr : ''), 'bad');
        } else {
            say('已忽略 ' + num(done.length) + ' 款' + tail, 'good');
        }
    }

    async function doUndo() {
        if (state.busy) return;
        const b = lastBatch();
        if (!b) return say('没有可撤销的批次', 'bad');
        const ok = await confirmBox('撤销上次忽略的 ' + num(b.ids.length) + ' 款游戏？');
        if (!ok) return;

        state.stop = false;
        setBusy(true, 'ignore');
        ui.btnIgnore.disabled = true;
        ui.bar.hidden = false;
        progress(0, b.ids.length);

        let done = 0;
        for (let i = 0; i < b.ids.length; i++) {
            if (state.stop) break;
            say('恢复中 ' + (i + 1) + '/' + b.ids.length);
            try {
                const res = await setIgnore(b.ids[i], true);
                if (res.ok) done++;
            } catch (e) {}
            progress(i + 1, b.ids.length);
            if (i + 1 < b.ids.length) await sleep(CFG.gap);
        }

        markBatchUndone(b);
        setBusy(false, 'ignore');
        refreshUndo();
        try {
            state.profile = await getUserProfile();
            profileAt = Date.now();
        } catch (e) {}
        if (state.scanned) renderRows();
        say('已恢复 ' + num(done) + '/' + num(b.ids.length) + ' 款', done ? 'good' : 'bad');
    }

    // --- 确认弹窗 ---
    function confirmBox(text, title) {
        return new Promise((resolve) => {
            if (!ui || !ui.shadow) return resolve(window.confirm(text));
            $$('.spi-mask', ui.shadow).forEach((m) => m.remove());

            const mask = document.createElement('div');
            mask.className = 'spi-mask';
            mask.innerHTML =
                '<div class="spi-dlg" role="alertdialog" aria-modal="true">'
                + '<div class="spi-dlg-hd"></div>'
                + '<p></p><div class="r">'
                + '<button class="spi-btn dim" type="button" data-v="0">取消</button>'
                + '<button class="spi-btn pri" type="button" data-v="1">确定</button></div></div>';
            $('.spi-dlg-hd', mask).textContent = title || '确认操作';
            $('p', mask).textContent = text;

            let closed = false;
            function done(v) {
                if (closed) return;
                closed = true;
                document.removeEventListener('keydown', onKey, true);
                mask.remove();
                resolve(v);
            }
            function onKey(e) {
                if (e.key === 'Escape') {
                    e.preventDefault();
                    e.stopPropagation();
                    done(false);
                }
            }
            mask.addEventListener('click', (e) => {
                if (e.target === mask) return done(false);
                const t = e.target.closest('[data-v]');
                if (!t) return;
                done(t.getAttribute('data-v') === '1');
            });
            document.addEventListener('keydown', onKey, true);
            ui.shadow.appendChild(mask);
            const cancelBtn = $('[data-v="0"]', mask);
            if (cancelBtn && typeof cancelBtn.focus === 'function') cancelBtn.focus();
        });
    }

    // --- 批量清理流程 ---
    const makeCell = (text, color, title) => {
        const td = document.createElement('td');
        const span = document.createElement('span');
        span.textContent = text;
        if (color) span.style.color = color;
        if (title) td.title = title;
        td.appendChild(span);
        return td;
    };

    const makeTargetCell = (target) => {
        const td = document.createElement('td');
        const a = document.createElement('a');
        a.className = 'cell-link';
        a.href = target.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = target.label;
        td.appendChild(a);
        return td;
    };

    const appendResultRow = (target, segments, rowState) => {
        const tr = document.createElement('tr');
        if (rowState) tr.setAttribute('data-state', rowState);
        tr.hidden = cleanState.filter !== 'all' && rowState !== cleanState.filter;
        tr.appendChild(makeTargetCell(target));
        tr.appendChild(makeCell(TYPE_LABEL[target.type], C_MUTE));

        const td = document.createElement('td');
        segments.forEach((seg, i) => {
            if (i > 0) {
                const sep = document.createElement('span');
                sep.textContent = ' · ';
                sep.style.color = '#4f708b';
                td.appendChild(sep);
            }
            const span = document.createElement('span');
            span.textContent = seg.text;
            if (seg.color) span.style.color = seg.color;
            if (seg.title) span.title = seg.title;
            td.appendChild(span);
        });
        tr.appendChild(td);
        ui.clean.body.appendChild(tr);
        ui.clean.wrap.scrollTop = ui.clean.wrap.scrollHeight;
    };

    function setCleanFilter(v) {
        if (['all', 'success', 'skipped', 'fail'].indexOf(v) < 0) v = 'all';
        cleanState.filter = v;
        if (ui && ui.clean.filter) {
            $$('[data-act="clean-filter"]', ui.clean.filter).forEach((b) => {
                const on = b.getAttribute('data-v') === v;
                b.classList.toggle('on', on);
                b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
        }
        if (ui && ui.clean.body) {
            $$('tr', ui.clean.body).forEach((tr) => {
                const st = tr.getAttribute('data-state') || '';
                tr.hidden = v !== 'all' && st !== v;
            });
        }
    }

    function updateCleanFilterCounts() {
        if (!ui || !ui.clean.filter) return;
        const s = cleanState.stats;
        const labels = {
            all: '全部' + (s.total ? ' ' + s.total : ''),
            success: '成功' + (s.success ? ' ' + s.success : ''),
            skipped: '跳过' + (s.skipped ? ' ' + s.skipped : ''),
            fail: '失败' + (s.fail ? ' ' + s.fail : '')
        };
        $$('[data-act="clean-filter"]', ui.clean.filter).forEach((b) => {
            const k = b.getAttribute('data-v');
            if (labels[k]) b.textContent = labels[k];
        });
        if (ui.clean.retryFail) {
            ui.clean.retryFail.hidden = cleanState.failedUrls.length === 0;
            if (cleanState.failedUrls.length) {
                ui.clean.retryFail.textContent = '重填失败项 (' + cleanState.failedUrls.length + ')';
            }
        }
    }

    function refillFailedCleanTargets() {
        if (state.busy || !cleanState.failedUrls.length) return;
        ui.clean.input.value = uniq(cleanState.failedUrls).join('\n');
        updateCleanInputMeta();
        setCleanMsg('已将 ' + cleanState.failedUrls.length + ' 条失败项重新填入输入框', 'good');
    }

    async function scanGhosts() {
        if (state.busy) return;
        const nocache = '_=' + Math.floor(Math.random() * 100000);
        setCleanMsg('正在读取商店底层数据...', '');
        ui.clean.wrap.style.display = 'none';
        if (ui.clean.resCard) ui.clean.resCard.hidden = true;
        ui.clean.btnScan.disabled = true;
        setBtnText(ui.clean.btnScan, '正在读取...');

        try {
            const ownedAppIDs = new Set();
            let rawWishlist = [];
            const userdataRes = await fetch('https://store.steampowered.com/dynamicstore/userdata/?' + nocache, {
                credentials: 'include'
            });
            const userdata = await userdataRes.json().catch(() => null);
            if (!userdata) {
                setCleanMsg('商店返回的不是数据（可能被跳到登录页），请刷新页面后重试。', 'bad');
                return;
            }
            if (Array.isArray(userdata.rgOwnedApps)) {
                userdata.rgOwnedApps.forEach((id) => ownedAppIDs.add(Number(id)));
            }
            if (Array.isArray(userdata.rgWishlist)) rawWishlist = userdata.rgWishlist.map(Number);
            if (rawWishlist.length === 0) {
                setCleanMsg('未能读到愿望单数据（可能未登录或接口结构有变动）。', 'bad');
                return;
            }

            setCleanMsg('正在对账全量社区库（资产庞大需要数秒）...', '');
            const gamesHtml = await downloadCommunityGames();
            if (!gamesHtml) {
                setCleanMsg('社区库读取失败，已中止对账（避免误判）。', 'bad');
                return;
            }
            for (const m of gamesHtml.matchAll(/"appid"\s*:\s*(\d+)/g)) ownedAppIDs.add(Number(m[1]));
            const ghostIds = rawWishlist.filter((id) => ownedAppIDs.has(id));

            if (ghostIds.length === 0) {
                setCleanMsg('对账完毕：未发现任何幽灵残留！', 'good');
            } else {
                ui.clean.input.value = ghostIds.map((id) => 'https://store.steampowered.com/app/' + id + '/').join('\n');
                updateCleanInputMeta();
                setCleanMsg('成功抓获 ' + ghostIds.length + ' 个已购残留项目（共扫描愿望单 ' + rawWishlist.length + ' 项）！已填入文本框。', 'good');
            }
        } catch (e) {
            setCleanMsg('扫描发生异常，详情请见控制台。', 'bad');
        } finally {
            ui.clean.btnScan.disabled = state.busy;
            setBtnText(ui.clean.btnScan, '扫描幽灵残留');
        }
    }

    function stopClean() {
        cleanState.stop = true;
        setCleanMsg('正在停止…', '');
    }

    // 群组核对与多策略退群
    async function cleanGroupTarget(target, groupCtx, onStatus) {
        const segments = [];
        let resultState = 'skipped';
        const info = await resolveGroupInfo(target);
        const groupId = info ? info.id : (/^\d{10,20}$/.test(target.id) ? target.id : null);

        if (!groupId) {
            segments.push({
                text: '✘ 群组地址无法解析', color: C_BAD,
                title: '无法从 ' + target.url + ' 读取群组 ID（需确认链接是否有效、群组是否已被删除）'
            });
            return { state: 'fail', segments: segments };
        }

        target.url = 'https://steamcommunity.com/gid/' + groupId;
        if (!cleanState.mySteamId && info && info.steamId) cleanState.mySteamId = info.steamId;

        if (!groupCtx.loaded) {
            if (onStatus) onStatus('正在核对「我的群组」列表...');
            groupCtx.myGroups = await loadMyGroups(cleanState.mySteamId);
            groupCtx.loaded = true;
        }

        const myGroups = groupCtx.myGroups;
        const vanity = info.vanity ? info.vanity.toLowerCase() : null;
        const inList = !!myGroups
            && (myGroups.set.has(groupId) || (!!vanity && myGroups.set.has(vanity)));
        const pageState = info.state;

        let member;
        if (pageState === 'in') member = true;
        else if (myGroups) member = inList;
        else if (pageState === 'out') member = false;
        else member = null;

        if (pageState === 'anon' && !inList) {
            segments.push({
                text: '✘ 群组页未登录', color: C_BAD,
                title: '抓到的群组页是未登录版本，判断不了成员状态（浏览器可能拦截了社区站的 Cookie）'
            });
            resultState = 'fail';
        } else if (pageState === 'error' && !inList) {
            segments.push({
                text: '✘ 群组页打不开', color: C_BAD,
                title: '群组页返回的是社区站错误页：群组可能已删除，或仅成员可访问'
            });
            resultState = 'fail';
        } else if (member === false) {
            segments.push({
                text: '○ 未加入', color: C_MUTE,
                title: myGroups
                    ? '「我的群组」列表（共 ' + myGroups.count + ' 个）里没有它'
                    : '群组页只提供了「加入组」按钮'
            });
        } else if (member === null) {
            target.url = info.pageUrl + '#sc-auto-leave';
            segments.push({
                text: '✘ 无法判断成员状态', color: C_BAD,
                title: '「我的群组」列表读取失败（' + (cleanState.lastGroupsError || '未知原因') + '），'
                    + '群组页=' + pageState + '（登录后加入/退出表单会同时存在，看不出状态）。'
                    + '点左侧群组链接可打开群组页并自动退出。'
            });
            resultState = 'fail';
        } else {
            const groupSid = (pageState === 'anon' ? null : info.sessionId)
                || (myGroups && myGroups.sessionId) || null;

            let form = info.form;
            if (!form) {
                const fresh = await gmGet(info.pageUrl + '?_=' + Date.now(), 20000);
                form = fresh ? parseLeaveForm(fresh) : null;
            }
            const sidKey = form
                ? ['sessionID', 'sessionid', 'sessionId'].find((k) => form.fields[k] != null)
                : null;

            if (!form) {
                segments.push({
                    text: '✘ 页面未提供退出入口', color: C_BAD,
                    title: '群组页里没有 leave_group_form，脚本没有任何不猜测的办法退出它。'
                        + '这种情况多半是 Steam 把该页面渲染成了「未加入」的样子（与「我的群组」列表矛盾），'
                        + '请点开该群组手动退出。'
                });
                resultState = 'fail';
            } else {
                const ORIGIN = 'https://steamcommunity.com';
                const variants = [
                    { name: '原样', fields: form.fields, headers: null, referer: null },
                    { name: '+Origin', fields: form.fields, headers: { Origin: ORIGIN }, referer: null },
                    {
                        name: '+Origin+Referer', fields: form.fields,
                        headers: { Origin: ORIGIN }, referer: info.pageUrl
                    },
                    {
                        name: '+Origin+Referer+XHR', fields: form.fields,
                        headers: { Origin: ORIGIN, 'X-Requested-With': 'XMLHttpRequest' },
                        referer: info.pageUrl
                    }
                ];
                if (groupSid && sidKey && form.fields[sidKey] !== groupSid) {
                    variants.push({
                        name: '换token',
                        fields: Object.assign({}, form.fields, { [sidKey]: groupSid }),
                        headers: null,
                        referer: info.pageUrl
                    });
                }

                const trail = [];
                let res = null;
                for (const v of variants) {
                    const r = await requestLeaveGroupViaForm(
                        { action: form.action, fields: v.fields }, groupSid, v.referer, v.headers
                    );
                    trail.push(v.name + '=' + (r.ok ? 'OK' : (r.status || r.reason)));
                    res = r;
                    if (r.ok) break;
                    if (r.status === 429) break;
                }

                if (!res || !res.ok) {
                    target.url = info.pageUrl + '#sc-auto-leave';
                    segments.push({
                        text: '✘ ' + (res ? res.reason : '请求失败'), color: C_BAD,
                        title: [
                            res && (res.detail || res.reason),
                            'POST ' + form.action,
                            '尝试: ' + trail.join(' / '),
                            res && res.sent ? '字段: ' + res.sent : '',
                            '点左侧群组链接可打开群组页自动退出'
                        ].filter(Boolean).join(' · ')
                    });
                    resultState = 'fail';
                } else {
                    let left = null;
                    if (inList) {
                        const fresh = await loadMyGroups(cleanState.mySteamId);
                        if (fresh) {
                            groupCtx.myGroups = fresh;
                            left = !(fresh.set.has(groupId) || (!!vanity && fresh.set.has(vanity)));
                        }
                    } else if (pageState === 'in') {
                        const after = await gmGet(info.pageUrl + '?_=' + Date.now(), 20000);
                        const afterState = readGroupState(after);
                        if (afterState === 'out') left = true;
                        else if (afterState === 'in') left = false;
                    }
                    if (left === true) {
                        segments.push({ text: '✔ 已退出', color: C_OK });
                        resultState = 'success';
                    } else if (left === false) {
                        segments.push({
                            text: '✘ 未确认退出', color: C_BAD,
                            title: '提交后仍然查得到这个群组，可能被限流或需要重试'
                        });
                        resultState = 'fail';
                    } else {
                        segments.push({
                            text: '⚠ 已提交（未验证）', color: '#d2e885',
                            title: '请求已发出，但刷新后无法确认结果，建议手动查看该群组'
                        });
                    }
                }
            }
        }
        return { state: resultState, segments: segments };
    }

    async function doClean() {
        if (state.busy) return;
        const sid = sessionId();
        if (!sid) return setCleanMsg('错误：未找到登录状态', 'bad');

        const targets = parseTargets(ui.clean.input.value);
        if (targets.length === 0) return setCleanMsg('未识别到有效的 Steam 链接或 AppID！', 'bad');

        const withUnfollow = ui.clean.check.checked;
        const hasApp = targets.some((t) => t.type === 'app');
        const hasCurator = targets.some((t) => t.type === 'curator');
        const hasCreator = targets.some((t) => t.type === 'creator');
        const hasGroup = targets.some((t) => t.type === 'group');

        cleanState.stop = false;
        cleanState.lastGroupsError = '';
        cleanState.failedUrls = [];
        cleanState.stats = { total: 0, success: 0, skipped: 0, fail: 0 };
        setCleanFilter('all');
        updateCleanFilterCounts();

        setBusy(true, 'clean');
        setBtnText(ui.clean.btnClear, '正在清理...');
        ui.clean.body.innerHTML = '';
        ui.clean.wrap.style.display = 'block';
        if (ui.clean.resCard) ui.clean.resCard.hidden = false;
        if (ui.scrolls && ui.scrolls.clean) ui.scrolls.clean.scrollTop = 0;
        setCleanMsg('正在读取当前账户状态...', '');
        cleanProgress(0, targets.length);

        const userState = (hasApp || hasCurator || hasCreator) ? await requestUserState() : null;
        const groupCtx = { loaded: false, myGroups: null };
        if (hasGroup) setCleanMsg('正在读取群组信息...', '');

        let success = 0;
        let skipped = 0;
        let fail = 0;

        try {
            for (let i = 0; i < targets.length; i++) {
                if (cleanState.stop) break;
                const target = targets[i];
                const retryUrl = target.url;
                let segments = [];
                let resultState = 'skipped';

                if (target.type === 'app') {
                    const inWishlist = !userState || !userState.wishlist || userState.wishlist.has(Number(target.id));
                    const isFollowed = !userState || !userState.followed || userState.followed.has(Number(target.id));
                    const jobs = [
                        inWishlist ? requestRemoveWishlist(target.id, sid) : Promise.resolve({ ok: true, skipped: true })
                    ];
                    if (withUnfollow) {
                        jobs.push(isFollowed
                            ? requestUnfollowStore(target.id, sid)
                            : Promise.resolve({ ok: true, untouched: true }));
                    }
                    const [wish, follow] = await Promise.all(jobs);

                    if (wish.ok && wish.skipped) {
                        segments.push({ text: '愿望单 ○ 不在', color: C_MUTE });
                    } else if (wish.ok) {
                        segments.push({ text: '愿望单 ✔ 已移除', color: C_OK });
                        resultState = 'success';
                    } else {
                        segments.push({ text: '愿望单 ✘ ' + wish.reason, color: C_BAD, title: wish.reason });
                        resultState = 'fail';
                    }
                    if (withUnfollow) {
                        if (follow.ok && follow.untouched) {
                            segments.push({ text: '关注 ○ 未关注', color: C_MUTE });
                        } else if (follow.ok) {
                            segments.push({ text: '关注 ✔ 已取消', color: C_OK });
                            if (resultState !== 'fail') resultState = 'success';
                        } else {
                            segments.push({ text: '关注 ✘ ' + follow.reason, color: C_BAD, title: follow.reason });
                            resultState = 'fail';
                        }
                    }
                } else if (target.type === 'curator') {
                    const isFollowed = !userState || !userState.curators || userState.curators.has(target.id);
                    if (!isFollowed) {
                        segments.push({ text: '关注 ○ 未关注', color: C_MUTE });
                    } else {
                        const res = await requestUnfollowCurator(target.id, sid);
                        if (res.ok) {
                            segments.push({ text: '关注 ✔ 已取消', color: C_OK });
                            resultState = 'success';
                        } else {
                            segments.push({ text: '关注 ✘ ' + res.reason, color: C_BAD, title: res.detail || res.reason });
                            resultState = 'fail';
                        }
                    }
                } else if (target.type === 'creator') {
                    const cid = await resolveCreatorClanId(target.id);
                    if (!cid) {
                        segments.push({ text: '关注 ✘ 创作者主页无法解析', color: C_BAD, title: '无法从 ' + target.url + ' 读取 clanid' });
                        resultState = 'fail';
                    } else {
                        const isFollowed = !userState || !userState.creators || userState.creators.has(String(cid));
                        if (!isFollowed) {
                            segments.push({ text: '关注 ○ 未关注', color: C_MUTE });
                        } else {
                            const res = await requestUnfollowCurator(cid, sid);
                            if (res.ok) {
                                segments.push({ text: '关注 ✔ 已取消', color: C_OK });
                                resultState = 'success';
                            } else {
                                segments.push({ text: '关注 ✘ ' + res.reason, color: C_BAD, title: res.detail || res.reason });
                                resultState = 'fail';
                            }
                        }
                    }
                } else {
                    const gr = await cleanGroupTarget(target, groupCtx, (m) => setCleanMsg(m, ''));
                    segments = gr.segments;
                    resultState = gr.state;
                }

                if (resultState === 'success') success++;
                else if (resultState === 'fail') {
                    fail++;
                    cleanState.failedUrls.push(retryUrl);
                } else {
                    skipped++;
                }

                cleanState.stats = { total: i + 1, success, skipped, fail };
                appendResultRow(target, segments, resultState);
                updateCleanFilterCounts();
                cleanProgress(i + 1, targets.length);
                setCleanMsg('进度 ' + (i + 1) + '/' + targets.length + ' · 成功 ' + success + ' · 无需处理 ' + skipped + ' · 失败 ' + fail, '');
                if (i < targets.length - 1) await sleep(CFG.cleanGap);
            }
        } finally {
            const allGood = fail === 0;
            let tip = allGood ? '请刷新页面查看结果。' : '失败项可按原因处理后重试，请先刷新页面。';
            if (hasGroup && !groupCtx.myGroups) {
                tip += '（未能读取「我的群组」列表：' + (cleanState.lastGroupsError || '未知原因') + '；群组结果仅依据群组页判断）';
            }
            setCleanMsg('处理完毕：共 ' + targets.length + ' 项 · 成功 ' + success + ' · 无需处理 ' + skipped + ' · 失败 ' + fail + '。' + tip,
                allGood ? 'good' : 'bad');
            setBusy(false, 'clean');
            setBtnText(ui.clean.btnClear, '开始批量取消');
        }
    }

    // --- 任务管理流程 ---
    function taskMsg(text, kind) {
        if (!ui) return;
        ui.task.msg.textContent = text || '';
        ui.task.msg.className = 'spi-note' + (kind ? ' ' + kind : '');
        ui.task.msg.setAttribute('role', kind === 'bad' ? 'alert' : 'status');
        if (ui.task.undoBtn) ui.task.undoBtn.hidden = true;
    }

    function downloadJson(name, data) {
        try {
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = name;
            document.body.appendChild(a);
            a.click();
            setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
            return true;
        } catch (e) {
            return false;
        }
    }

    function taskImport(text) {
        let j;
        try {
            j = JSON.parse(String(text || '').trim());
        } catch (e) {
            const m = '导入失败：不是合法 JSON（' + e.message + '）';
            settingsMsg(m, 'bad');
            return taskMsg(m, 'bad');
        }
        const list = Array.isArray(j) ? j : (j && Array.isArray(j.records) ? j.records : null);
        if (!list) {
            settingsMsg('导入失败：缺少 records 数组', 'bad');
            return taskMsg('导入失败：缺少 records 数组', 'bad');
        }
        const db = readTaskDb();
        let added = 0;
        let skipped = 0;
        list.forEach((raw) => {
            const rec = normRecord(raw);
            if (!rec) { skipped++; return; }
            const before = db.records.some((r) => r.taskUrl === rec.taskUrl);
            upsertTaskRecord(db, rec);
            if (!before) added++;
        });
        writeTaskDb(db);
        renderTaskRecords();
        const okMsg = '导入完成：新增 ' + added + ' 条，更新 ' + (list.length - added - skipped) + ' 条，跳过 ' + skipped + ' 条';
        settingsMsg(okMsg, 'good');
        taskMsg(okMsg, 'good');
    }

    function taskExport() {
        const db = readTaskDb();
        if (!db.records.length) {
            settingsMsg('记录库为空，没有可导出的内容', 'bad');
            return taskMsg('记录库为空，没有可导出的内容', 'bad');
        }
        const ok = downloadJson('steam-tasks-' + toLocalIso().slice(0, 10) + '.json', db);
        const msg = ok ? '已导出 ' + db.records.length + ' 条记录' : '导出失败：浏览器拒绝了下载';
        settingsMsg(msg, ok ? 'good' : 'bad');
        taskMsg(msg, ok ? 'good' : 'bad');
    }

    function taskSample() {
        const sample = {
            _说明: {
                用途: 'Steam 整理助手任务导入模板（标准 JSON，可直接修改 records 后导入，无需删除 _说明 字段）',
                填写步骤: [
                    '1. 保留 version 和 records 结构，将 records 中的 3 条示例替换为你的任务记录',
                    '2. 每条记录重点填写 taskUrl、completedAt（或抽奖的 drawAt）以及 targets',
                    '3. 在面板「设置 → 任务记录导入 / 备份」中粘贴文本或点「选择文件」导入（仅写本地记录，不发 Steam 请求）'
                ],
                记录字段说明: {
                    taskUrl: '必填。任务页完整链接（仅支持 givee.club 或 give.gamesforfarm.com）',
                    site: '可选（留空会按 taskUrl 自动识别）。取值：givee | gamesforfarm',
                    kind: '任务类型：instant（Givee 即时领Key，完成即可清理）| giveaway（Givee 抽奖，到 drawAt 开奖后可清理）| normal（GamesForFarm 普通任务，completedAt 后满 3 天可清理）| needsAnalysis（待分析，暂不自动清理）',
                    completedAt: '完成时间，ISO 格式如 2026-12-24T11:00:00+08:00（normal / instant 填此项才会计算可清理时间）',
                    drawAt: '开奖时间，仅 givee 的 giveaway 抽奖任务需要填，格式同 completedAt；其他类型留空 ""',
                    note: '可选。自定义备注信息',
                    targets: '该任务涉及的 Steam 目标数组（游戏 / 鉴赏家 / 开发商发行商 / 群组）'
                },
                targets子项说明: {
                    type: '目标类型：app（游戏）| curator（鉴赏家）| creator（开发商/发行商主页）| group（Steam 群组）；creator 也可简写为 developer / publisher',
                    id: '目标 ID：app 填数字 AppID；curator 填鉴赏家数字 clanid；creator 填 /developer/ 或 /publisher/ 后面的名称（大小写不敏感，脚本会自动解析成 clanid），也可直接填纯数字 clanid；group 填群组 URL 名称或纯数字 gid',
                    actions: '仅 type="app" 时填写：["wishlist"]（加愿望单）、["follow"]（关注游戏）、["playtime"]（Demo/游戏挂时长，可配合 minutes 字段），或组合数组',
                    origin: '来源标记：task（做任务加的，到期会自动撤销）| user（自己原本就加过的，到期时受保护跳过清理）'
                }
            },
            version: 1,
            exportedAt: '',
            records: [
                {
                    _示例说明: '【示例 1】GamesForFarm 普通任务：completedAt 满 3 天后可清理；下方演示了游戏愿望单、受保护项目、关注游戏、鉴赏家、开发商/发行商、群组 6 种目标写法',
                    taskUrl: 'https://give.gamesforfarm.com/game?n=226',
                    site: 'gamesforfarm',
                    kind: 'normal',
                    completedAt: '2026-12-24T11:00:00+08:00',
                    drawAt: '',
                    note: '示例：普通任务，完成后 3 天可清理',
                    targets: [
                        { _说明: '任务加的愿望单（到期会移除）', type: 'app', id: '5767020', actions: ['wishlist'], origin: 'task' },
                        { _说明: '自己原本就在愿望单的游戏（origin=user，到期会跳过保护）', type: 'app', id: '5185740', actions: ['wishlist'], origin: 'user' },
                        { _说明: '任务关注的游戏（到期会取消关注；若同时加愿望单可写 ["wishlist", "follow"]）', type: 'app', id: '5281760', actions: ['follow'], origin: 'task' },
                        { _说明: '任务关注的鉴赏家（store.steampowered.com/curator/后面的数字）', type: 'curator', id: '12345678', origin: 'task' },
                        { _说明: '任务关注的开发商/发行商主页（/developer/ 或 /publisher/ 后面的名称；到期会取消关注）', type: 'creator', id: 'RedenelGO', origin: 'task' },
                        { _说明: '任务加入的群组（steamcommunity.com/groups/后面的名称，或 gid 数字）', type: 'group', id: 'xxx', origin: 'task' }
                    ]
                },
                {
                    _示例说明: '【示例 2】Givee 即时领 Key 任务：填了 completedAt 后立即处于「可清理」状态',
                    taskUrl: 'https://givee.club/zh/event/1541',
                    site: 'givee',
                    kind: 'instant',
                    completedAt: '2026-12-01T10:00:00+08:00',
                    drawAt: '',
                    note: '示例：即时领 Key',
                    targets: [
                        { type: 'app', id: '4162280', actions: ['wishlist'], origin: 'task' }
                    ]
                },
                {
                    _示例说明: '【示例 3】Givee 抽奖任务：kind 填 giveaway，drawAt 填开奖时间，到点后变为「可清理」',
                    taskUrl: 'https://givee.club/zh/event/1542',
                    site: 'givee',
                    kind: 'giveaway',
                    completedAt: '2026-12-20T10:00:00+08:00',
                    drawAt: '2026-12-31T21:59:30+08:00',
                    note: '示例：抽奖，drawAt 即开奖时间，到点可清理',
                    targets: [
                        { type: 'app', id: '5281760', actions: ['follow'], origin: 'task' }
                    ]
                }
            ]
        };
        const ok = downloadJson('steam-tasks-sample.json', sample);
        const msg = ok ? '已下载带填写说明的样本文件，按 _说明 修改 records 后即可直接导入' : '下载样本失败';
        settingsMsg(msg, ok ? 'good' : 'bad');
        taskMsg(msg, ok ? 'good' : 'bad');
    }

    function toggleTaskTools() {
        if (!ui || !ui.task.toolsBd) return;
        const bd = ui.task.toolsBd;
        bd.hidden = !bd.hidden;
        const btn = $('[data-act="task-tools"]', ui.shadow);
        if (btn) btn.setAttribute('aria-expanded', bd.hidden ? 'false' : 'true');
    }

    function syncAsfCfgUI() {
        if (!ui) return;
        const cfg = readAsfCfg();
        if (ui.task.asfUrl) ui.task.asfUrl.value = cfg.url || '';
        if (ui.task.asfPass) ui.task.asfPass.value = cfg.password || '';
        if (ui.task.asfBot) ui.task.asfBot.value = cfg.bot || '';
        if (ui.task.asfBadge) {
            const on = asfConfigured(cfg);
            ui.task.asfBadge.textContent = on ? '已配置 · ' + asfBotName(cfg) : '未配置';
            ui.task.asfBadge.classList.toggle('on', on);
        }
        if (ui.wishCatOn) ui.wishCatOn.checked = readWishCatEnabled();
        if (ui.wishCatIn) {
            ui.wishCatIn.value = readWishCat();
            ui.wishCatIn.disabled = !readWishCatEnabled();
        }
    }

    function openAsfSettings() {
        if (!ui) return;
        setTab('settings');
        syncAsfCfgUI();
        if (ui.task.asfUrl) ui.task.asfUrl.focus();
    }

    function saveWishCatPanel() {
        if (!ui || !ui.wishCatIn) return;
        const on = ui.wishCatOn ? writeWishCatEnabled(ui.wishCatOn.checked) : readWishCatEnabled();
        const v = writeWishCat(ui.wishCatIn.value);
        ui.wishCatIn.value = v;
        ui.wishCatIn.disabled = !on;
        settingsMsg(on
            ? '已保存并开启愿望单自动归类：「' + v + '」（不存在时自动新建）'
            : '已保存类别名称「' + v + '」（当前开关为关闭状态，勾选上方开关后生效）', 'good');
    }

    function toggleAsfPanel() {
        if (!ui || !ui.task.asfBd) return;
        const bd = ui.task.asfBd;
        bd.hidden = !bd.hidden;
        const btn = $('[data-act="asf-toggle"]', ui.shadow);
        if (btn) btn.setAttribute('aria-expanded', bd.hidden ? 'false' : 'true');
    }

    function saveAsfPanel() {
        if (!ui || !ui.task.asfUrl) return;
        const url = ui.task.asfUrl.value.trim();
        if (url && !asfEndpoint(url)) {
            return settingsMsg('ASF IPC 地址格式无效，请填写如 http://127.0.0.1:1242', 'bad');
        }
        const bot = ui.task.asfBot.value.trim();
        if (/\s/.test(bot)) {
            return settingsMsg('Bot 名称不能包含空格', 'bad');
        }
        writeAsfCfg({ url: url, password: ui.task.asfPass.value, bot: bot });
        syncAsfCfgUI();
        renderTaskContext();
        settingsMsg(url ? '已保存 ASF IPC 配置（Bot：' + asfBotName() + '）' : '已清空 ASF IPC 配置', 'good');
    }

    async function testAsfPanel() {
        if (!ui || !ui.task.asfUrl) return;
        const cfg = {
            url: ui.task.asfUrl.value.trim(),
            password: ui.task.asfPass.value,
            bot: ui.task.asfBot.value.trim()
        };
        if (!cfg.url) return settingsMsg('请先填写 ASF IPC 地址（如 http://127.0.0.1:1242）', 'bad');
        if (!asfEndpoint(cfg.url)) return settingsMsg('ASF IPC 地址格式无效', 'bad');
        if (/\s/.test(cfg.bot)) return settingsMsg('Bot 名称不能包含空格', 'bad');
        settingsMsg('正在连接 ASF IPC...', '');
        const cmd = cfg.bot ? ('status ' + cfg.bot) : 'version';
        const res = await asfCommand(cmd, cfg);
        if (!res.ok) return settingsMsg('ASF 连接失败：' + res.reason, 'bad');
        const reply = (res.reply || 'OK').replace(/\s+/g, ' ').trim();
        if (cfg.bot && /(?:couldn't find|not found|找不到|未找到)/i.test(reply)) {
            return settingsMsg('ASF IPC 已连通，但未找到 Bot「' + cfg.bot + '」：' + reply.slice(0, 90), 'bad');
        }
        writeAsfCfg(cfg);
        syncAsfCfgUI();
        renderTaskContext();
        let summary;
        if (cfg.bot) {
            const isOff = /(?:未连接|已停止|未启动|offline|not\s+connected|stopped|не\s+подключ)/i.test(reply);
            summary = '✔ ASF 连接成功（配置已保存）· ' + cfg.bot + (isOff ? '（离线/未运行）' : '（在线）');
        } else {
            const ver = (reply.match(/ASF\s+V[\d.]+/i) || [])[0] || '已连通';
            summary = '✔ ASF 连接成功（配置已保存）· ' + ver;
        }
        settingsMsg(summary, 'good');
        if (ui && ui.settingsMsg) ui.settingsMsg.title = reply;
    }

    function markPlayTargetFlags(taskUrl, appId, patch) {
        if (!taskUrl || !appId) return;
        const db = readTaskDb();
        let changed = false;
        db.records.forEach((rec) => {
            if (rec.taskUrl !== taskUrl) return;
            (rec.targets || []).forEach((t) => {
                if (t.type === 'app' && String(t.id) === String(appId)) {
                    Object.assign(t, patch);
                    changed = true;
                }
            });
        });
        if (changed) writeTaskDb(db);
    }

    function renderAsfBanner() {
        if (!ui || !ui.task.asfBanner) return;
        const box = ui.task.asfBanner;
        const idle = readAsfIdle();
        if (!idle || idle.dismissed || (idle.status !== 'running' && idle.status !== 'done')) {
            box.hidden = true;
            box.textContent = '';
            box.classList.remove('due-alert');
            return;
        }
        const now = Date.now();
        box.hidden = false;
        box.textContent = '';
        if (idle.status === 'running') {
            box.classList.remove('due-alert');
            const active = idle.items.filter((x) => !x.done);
            const maxEnd = active.reduce((m, x) => Math.max(m, x.endAt || 0), 0);
            const remain = formatCountdown(maxEnd - now);
            const names = active.map((x) => (x.name ? x.name + ' (' + x.id + ')' : 'App ' + x.id)).join('、');
            const top = document.createElement('div');
            top.className = 'stk-ctx-top';
            const title = document.createElement('span');
            title.className = 'stk-ctx-title';
            title.textContent = 'ASF 挂时长中 · 剩余 ' + remain;
            top.appendChild(title);
            const sp = document.createElement('span');
            sp.className = 'grow';
            top.appendChild(sp);
            const stopBtn = document.createElement('button');
            stopBtn.type = 'button';
            stopBtn.className = 'spi-btn danger sm';
            stopBtn.textContent = '立即停止';
            stopBtn.setAttribute('data-act', 'asf-stop');
            top.appendChild(stopBtn);
            box.appendChild(top);

            const sub = document.createElement('div');
            sub.className = 'stk-ctx-sub';
            sub.style.marginTop = '4px';
            const detail = active.map((x) => {
                const nm = x.name ? x.name + ' (' + x.id + ')' : 'App ' + x.id;
                return nm + '（目标 ' + x.targetMin + ' 分）';
            }).join('、');
            sub.textContent = detail + ' · 满时后自动 resume 停止并提示';
            box.appendChild(sub);
        } else {
            box.classList.add('due-alert');
            const names = idle.items.map((x) => (x.name ? x.name + ' (' + x.id + ')' : 'App ' + x.id)).join('、');
            const top = document.createElement('div');
            top.className = 'stk-ctx-top';
            const title = document.createElement('span');
            title.className = 'stk-ctx-title';
            title.textContent = '✔ ASF 挂时长已完成并自动停止';
            top.appendChild(title);
            const sp = document.createElement('span');
            sp.className = 'grow';
            top.appendChild(sp);
            if (idle.taskUrl) {
                const openLink = document.createElement('a');
                openLink.className = 'spi-btn dim sm';
                openLink.href = idle.taskUrl;
                openLink.target = '_blank';
                openLink.rel = 'noopener noreferrer';
                openLink.textContent = '去任务页验证';
                openLink.style.textDecoration = 'none';
                top.appendChild(openLink);
            }
            const closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.className = 'spi-btn dim sm';
            closeBtn.textContent = '知道了';
            closeBtn.setAttribute('data-act', 'asf-dismiss');
            top.appendChild(closeBtn);
            box.appendChild(top);

            const sub = document.createElement('div');
            sub.className = 'stk-ctx-sub';
            sub.style.marginTop = '4px';
            sub.textContent = names + ' 已挂满需求时长 + 1 分钟；领完 Key 标记完成后，可在下方任务卡片点击「移出库」清理 Demo。';
            box.appendChild(sub);
        }
    }

    async function startAsfIdle(taskUrl, playTargets) {
        if (!asfConfigured()) return { ok: false, reason: '未配置 ASF IPC' };
        const cfg = readAsfCfg();
        const bot = asfBotName(cfg);
        const now = Date.now();
        const items = (playTargets || []).map((t) => {
            const req = Math.max(1, Math.ceil(Number(t.minutes) || 30));
            const targetMin = req + 1;
            return {
                id: String(t.id),
                name: t.name || '',
                requiredMin: req,
                targetMin: targetMin,
                endAt: now + targetMin * 60000,
                done: false
            };
        });
        if (!items.length) return { ok: false, reason: '无挂时长目标' };
        const res = await asfPlayApps(items.map((x) => x.id), cfg);
        if (!res.ok) return res;
        writeAsfIdle({
            bot: bot,
            taskUrl: taskUrl || '',
            status: 'running',
            startedAt: now,
            stoppingAt: 0,
            items: items,
            finishedAt: 0,
            dismissed: false
        });
        renderAsfBanner();
        renderTaskRecords();
        return { ok: true, items: items };
    }

    async function stopAsfIdle(manual) {
        const idle = readAsfIdle();
        const bot = (idle && idle.bot) || asfBotName();
        const res = await asfResumeBot(bot);
        if (idle) {
            if (manual) {
                writeAsfIdle(null);
            } else {
                idle.status = 'done';
                idle.finishedAt = Date.now();
                idle.dismissed = false;
                writeAsfIdle(idle);
            }
        }
        renderAsfBanner();
        renderTaskRecords();
        if (manual) {
            taskMsg(res.ok ? '已发送 !resume 停止 ASF 挂时长' : '停止命令返回异常：' + res.reason, res.ok ? 'good' : 'bad');
        }
        return res;
    }

    function dismissAsfBanner() {
        const idle = readAsfIdle();
        if (idle) {
            idle.dismissed = true;
            writeAsfIdle(idle);
        }
        renderAsfBanner();
    }

    let asfTickBusy = false;
    async function tickAsfIdle() {
        const idle = readAsfIdle();
        if (!idle) return;
        if (idle.status === 'done') {
            if (ui && ui.task.asfBanner && ui.task.asfBanner.hidden && !idle.dismissed) renderAsfBanner();
            return;
        }
        if (idle.status !== 'running') return;

        const now = Date.now();
        const dueItems = idle.items.filter((x) => !x.done && now >= x.endAt);
        if (!dueItems.length) {
            renderAsfBanner();
            if (ui && ui.task.recs) {
                $$('[data-asf-cd]', ui.task.recs).forEach((el) => {
                    const id = el.getAttribute('data-asf-cd');
                    const it = idle.items.find((x) => String(x.id) === String(id) && !x.done);
                    if (it) el.textContent = '挂机中 ' + formatCountdown(it.endAt - now);
                });
            }
            return;
        }

        if (asfTickBusy || (idle.stoppingAt && now - idle.stoppingAt < 15000)) return;
        asfTickBusy = true;
        try {
            idle.stoppingAt = now;
            writeAsfIdle(idle);

            dueItems.forEach((x) => {
                x.done = true;
                markPlayTargetFlags(idle.taskUrl, x.id, { played: true });
            });
            const remain = idle.items.filter((x) => !x.done);
            let cmdRes;
            if (remain.length) {
                cmdRes = await asfPlayApps(remain.map((x) => x.id));
                idle.stoppingAt = 0;
                writeAsfIdle(idle);
            } else {
                cmdRes = await asfResumeBot(idle.bot);
                idle.status = 'done';
                idle.finishedAt = Date.now();
                idle.dismissed = false;
                idle.stoppingAt = 0;
                writeAsfIdle(idle);
            }
            renderAsfBanner();
            renderTaskRecords();
            const label = dueItems.map((x) => (x.name || ('App ' + x.id)) + '（' + x.targetMin + '分钟）').join('、');
            const msg = cmdRes && cmdRes.ok
                ? '✔ ASF 挂时长已完成并自动停止：' + label + '，请回任务页验证并在完成后手动移出库'
                : 'ASF 挂时长已满但自动停止异常（' + (cmdRes ? cmdRes.reason : '未知') + '），请手动检查 ASF：' + label;
            taskMsg(msg, cmdRes && cmdRes.ok ? 'good' : 'bad');
            notifyUser('Steam 整理助手 · ASF 挂时长完成', label + (cmdRes && cmdRes.ok ? ' 已自动停止，可回任务页验证' : ' 到达时长，请检查 ASF'));
        } finally {
            asfTickBusy = false;
        }
    }

    async function startPlayTargetFromCard(taskUrl, appId) {
        if (state.busy || !taskUrl || !appId) return;
        if (!asfConfigured()) {
            openAsfSettings();
            return settingsMsg('请先配置 ASF IPC 地址与密码并保存，再返回任务管理启动挂时长', 'bad');
        }
        const db = readTaskDb();
        const rec = db.records.find((r) => r.taskUrl === taskUrl);
        const t = rec && (rec.targets || []).find((x) => x.type === 'app' && String(x.id) === String(appId));
        if (!t) return taskMsg('未找到对应挂时长目标', 'bad');

        setBusy(true, 'task');
        try {
            taskMsg('正在检查并添加 Demo ' + t.id + ' 到库...', '');
            const sid = await steamSessionId();
            const us = isTaskCrossOrigin() ? await gmUserState() : await requestUserState();
            const info = await resolveDemoInfo(t.id, !!t.isDemo);
            if (info.appId && info.appId !== t.id) t.id = info.appId;
            if (info.name && !t.name) t.name = info.name;
            if (info.subid && !t.subid) t.subid = info.subid;

            const reqMin = Math.max(1, Math.ceil(Number(t.minutes) || 30));
            const targetMin = reqMin + 1;
            const addRes = await addDemoToLibrary(t, { us: us }, sid, !!info.owned);
            if (!addRes.ok) {
                return taskMsg('Demo ' + t.id + ' 入库失败：' + addRes.reason, 'bad');
            }
            t.removed = false;
            t.played = false;
            writeTaskDb(db);

            taskMsg('正在通知 ASF 挂机 ' + t.id + '（目标 ' + targetMin + ' 分钟）...', '');
            const playRes = await startAsfIdle(taskUrl, [t]);
            if (!playRes.ok) {
                return taskMsg('ASF 启动挂机失败：' + playRes.reason, 'bad');
            }
            taskMsg('✔ ASF 已开始挂机 ' + (t.name || t.id) + '，将在 ' + targetMin + ' 分钟后自动停止并提示', 'good');
        } finally {
            setBusy(false, 'task');
        }
    }

    async function markPlayDoneFromCard(taskUrl, appId) {
        if (state.busy || !taskUrl || !appId) return;
        const db = readTaskDb();
        const rec = db.records.find((r) => r.taskUrl === taskUrl);
        const t = rec && (rec.targets || []).find((x) => x.type === 'app' && String(x.id) === String(appId));
        if (!t) return taskMsg('未找到对应挂时长目标', 'bad');

        const label = t.name ? t.name + ' (' + t.id + ')' : 'Demo ' + t.id;
        setBusy(true, 'task');
        try {
            const idle = readAsfIdle();
            if (idle && idle.status === 'running' && idle.items.some((x) => String(x.id) === String(t.id) && !x.done)) {
                idle.items.forEach((x) => {
                    if (String(x.id) === String(t.id)) x.done = true;
                });
                const remain = idle.items.filter((x) => !x.done);
                if (remain.length) {
                    writeAsfIdle(idle);
                    await asfPlayApps(remain.map((x) => x.id));
                } else {
                    await stopAsfIdle(true);
                }
            }
            t.played = true;
            writeTaskDb(db);
            renderAsfBanner();
            renderTaskRecords();
            taskMsg('✔ 已手动标记「' + label + '」为已挂满', 'good');
        } finally {
            setBusy(false, 'task');
        }
    }

    async function removeDemoFromCard(taskUrl, appId) {
        if (state.busy || !taskUrl || !appId) return;
        const db = readTaskDb();
        const rec = db.records.find((r) => r.taskUrl === taskUrl);
        const t = rec && (rec.targets || []).find((x) => x.type === 'app' && String(x.id) === String(appId));
        if (!t) return taskMsg('未找到对应 Demo 目标', 'bad');

        const label = t.name ? t.name + ' (' + t.id + ')' : 'Demo ' + t.id;
        const warnOrigin = t.origin === 'user' ? '\n注意：该条目在执行任务前已在你的库中。' : '';
        const ok = await confirmBox(
            '确定将「' + label + '」从 Steam 账户库中移除？' + warnOrigin + '\n（若正在通过 ASF 挂机此 Demo，会先自动停止挂机）',
            '确认移出 Steam 库'
        );
        if (!ok) return;

        setBusy(true, 'task');
        try {
            const idle = readAsfIdle();
            if (idle && idle.status === 'running' && idle.items.some((x) => String(x.id) === String(t.id) && !x.done)) {
                taskMsg('正在先停止 ASF 挂机...', '');
                await stopAsfIdle(true);
            }
            taskMsg(asfConfigured() ? '正在移除 Demo 免费许可...' : '正在读取 Steam 许可页并移除免费许可...', '');
            const sid = await steamSessionId();
            if (!sid && !asfConfigured()) return taskMsg('错误：未找到 Steam 登录状态', 'bad');

            const res = await removeDemoFromLibrary(t, sid);
            if (!res.ok) {
                writeTaskDb(db);
                return taskMsg('移出库失败：' + res.reason, 'bad');
            }
            t.removed = true;
            if (res.subid) t.subid = res.subid;
            writeTaskDb(db);
            renderTaskRecords();
            if (res.method === 'asf') {
                taskMsg('✔ 已通过 ASF 将 ' + label + ' 移出 Steam 库' + (res.alreadyRemoved ? '（原本已不在库中）' : ''), 'good');
            } else {
                taskMsg('✔ 已将 ' + label + ' 从 Steam 库中移除（Package ' + res.subid + '，已复核确认）', 'good');
            }
        } finally {
            setBusy(false, 'task');
        }
    }

    function setTaskFilter(v) {
        if (!ui) return;
        if (['all', 'due', 'wait'].indexOf(v) < 0) v = 'all';
        taskState.filter = v;
        taskState.limit = 50;
        $$('[data-act="task-filter"]', ui.shadow).forEach((b) => {
            const on = b.getAttribute('data-v') === v;
            b.classList.toggle('on', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        renderTaskRecords();
    }

    function toggleTaskDetail(url) {
        if (!ui || !url) return;
        taskState.open[url] = !taskState.open[url];
        const on = !!taskState.open[url];
        $$('.spi-rec-detail', ui.shadow).forEach((d) => {
            if (d.getAttribute('data-url') === url) d.hidden = !on;
        });
        $$('[data-act="task-detail"]', ui.shadow).forEach((b) => {
            if (b.getAttribute('data-url') !== url) return;
            b.textContent = on ? '收起' : '明细';
            b.setAttribute('aria-expanded', on ? 'true' : 'false');
        });
    }

    function taskRecStatus(rec, now) {
        if (rec.kind === 'needsAnalysis') return { text: '待分析', cls: 'warn', due: false };
        const at = cleanableAt(rec);
        if (at === null) return { text: '待填时间', cls: 'warn', due: false };
        if (at > now) {
            const d = Math.ceil((at - now) / 86400000);
            const h = Math.ceil((at - now) / 3600000);
            return { text: h < 48 ? h + ' 小时后可清理' : d + ' 天后可清理', cls: 'wait', due: false };
        }
        return { text: '可清理', cls: 'ok', due: true };
    }

    function taskTargetText(t) {
        if (t.type === 'app') {
            const actText = (t.actions || []).map((a) => {
                if (a === 'wishlist') return '愿望单';
                if (a === 'follow') return '关注';
                if (a === 'playtime') return '挂时长' + (t.minutes ? ' ' + t.minutes + '分' : '');
                return a;
            }).join('+');
            return (t.isDemo ? 'Demo ' : '游戏 ') + t.id + ' [' + actText + ']';
        }
        if (t.type === 'curator') return '鉴赏家 ' + t.id;
        if (t.type === 'creator') return '开发商/发行商 ' + t.id;
        return '群组 ' + t.id;
    }

    function renderTaskRecords() {
        if (!ui) return;
        const db = readTaskDb();
        const box = ui.task.recs;
        const now = Date.now();
        box.textContent = '';

        const all = db.records.map((rec) => ({
            rec: rec, st: taskRecStatus(rec, now), at: cleanableAt(rec)
        }));
        const due = all.filter((x) => x.st.due).length;
        const wait = all.length - due;

        // 到期近的排前，待分析/待填时间沉底
        all.sort((a, b) => (a.at === null ? Infinity : a.at) - (b.at === null ? Infinity : b.at));
        const list = all.filter((x) => taskState.filter === 'all'
            || (taskState.filter === 'due' ? x.st.due : !x.st.due));
        const shown = Math.min(list.length, taskState.limit);

        if (ui.task.sum) {
            ui.task.sum.textContent = '共 ' + all.length + ' 条 · 可清理 ' + due + ' 条'
                + (list.length > shown ? ' · 显示 ' + shown + '/' + list.length : '');
        }
        if (ui.task.filter) {
            const flabels = {
                all: '全部' + (all.length ? ' ' + all.length : ''),
                due: '可清理' + (due ? ' ' + due : ''),
                wait: '等待中' + (wait ? ' ' + wait : '')
            };
            $$('[data-act="task-filter"]', ui.task.filter).forEach((b) => {
                const k = b.getAttribute('data-v');
                if (flabels[k]) b.textContent = flabels[k];
            });
        }
        if (ui.tabNums.task) {
            ui.tabNums.task.textContent = due ? String(due) : '';
            ui.tabNums.task.classList.toggle('on', due > 0);
        }
        if (ui.badge) {
            ui.badge.textContent = due ? String(due) : '';
            ui.badge.classList.toggle('on', due > 0);
            const phrase = due ? due + ' 条任务可清理' : '';
            ui.fab.setAttribute('aria-label', due ? 'Steam 整理助手，' + phrase : 'Steam 整理助手');
            if (ui.live && due !== taskState.lastDue) ui.live.textContent = phrase;
            taskState.lastDue = due;
        }

        renderTaskContext();

        list.slice(0, taskState.limit).forEach((item) => {
            const rec = item.rec;
            const st = item.st;
            const card = document.createElement('div');
            card.className = 'spi-rec ' + (st.due ? 'due' : st.cls);

            const hd = document.createElement('div');
            hd.className = 'spi-rec-hd';

            const siteTag = document.createElement('span');
            siteTag.className = 'stk-site-tag ' + rec.site;
            siteTag.textContent = rec.site === 'givee' ? 'Givee' : 'GFF';
            siteTag.title = TASK_SITE_LABEL[rec.site] || rec.site;
            hd.appendChild(siteTag);

            const a = document.createElement('a');
            a.href = rec.taskUrl;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.textContent = formatTaskTitle(rec.taskUrl, rec.site);
            a.title = rec.taskUrl;
            hd.appendChild(a);

            const pill = document.createElement('span');
            pill.className = 'spi-pill ' + st.cls;
            pill.textContent = st.text;
            hd.appendChild(pill);

            const open = !!taskState.open[rec.taskUrl];
            const tg = document.createElement('button');
            tg.type = 'button';
            tg.className = 'spi-rec-tg';
            tg.textContent = open ? '收起' : '明细';
            tg.title = '展开 / 收起目标明细';
            tg.setAttribute('aria-expanded', open ? 'true' : 'false');
            tg.setAttribute('data-act', 'task-detail');
            tg.setAttribute('data-url', rec.taskUrl);
            hd.appendChild(tg);

            const x = document.createElement('button');
            x.type = 'button';
            x.className = 'spi-rec-x';
            x.textContent = '×';
            x.setAttribute('aria-label', '删除记录：' + rec.taskUrl);
            x.setAttribute('data-act', 'task-del');
            x.setAttribute('data-url', rec.taskUrl);
            hd.appendChild(x);
            card.appendChild(hd);

            const bd = document.createElement('div');
            bd.className = 'spi-rec-bd';
            const metaRow = document.createElement('div');
            metaRow.className = 'stk-rec-meta';

            const protectedN = (rec.targets || []).filter((t) => t.origin === 'user').length;
            const bits = [
                TASK_KIND_LABEL[rec.kind] || rec.kind,
                (rec.targets || []).length + ' 个目标'
            ];
            if (rec.completedAt) bits.push('完成 ' + formatShortTime(rec.completedAt));
            if (rec.drawAt) bits.push('开奖 ' + formatShortTime(rec.drawAt));
            const line = document.createElement('span');
            line.textContent = bits.join(' · ');
            metaRow.appendChild(line);

            if (protectedN) {
                const prot = document.createElement('span');
                prot.className = 'spi-pill prot';
                prot.innerHTML = ICONS.shield + '保护 ' + protectedN + ' 项';
                prot.title = '其中 ' + protectedN + ' 项为你自己原本加过的目标，到期清理时自动跳过';
                metaRow.appendChild(prot);
            }

            const needsCompletedAt = rec.kind !== 'needsAnalysis'
                && !(rec.site === 'givee' && rec.kind === 'giveaway')
                && !Number.isFinite(Date.parse(rec.completedAt));
            if (needsCompletedAt) {
                const doneBtn = document.createElement('button');
                doneBtn.type = 'button';
                doneBtn.className = 'stk-mark-done';
                doneBtn.textContent = '标记已完成';
                doneBtn.title = '写入当前时间为完成时间（completedAt），开始计算可清理时间';
                doneBtn.setAttribute('data-act', 'task-mark-done');
                doneBtn.setAttribute('data-url', rec.taskUrl);
                metaRow.appendChild(doneBtn);
            } else if (st.due) {
                const cleanBtn = document.createElement('button');
                cleanBtn.type = 'button';
                cleanBtn.className = 'stk-clean-one';
                cleanBtn.textContent = '清理此项';
                cleanBtn.title = '仅清理该到期任务对应的目标并删除此条记录（需二次确认）';
                cleanBtn.setAttribute('data-act', 'task-clean-one');
                cleanBtn.setAttribute('data-url', rec.taskUrl);
                metaRow.appendChild(cleanBtn);
            }
            bd.appendChild(metaRow);

            const playTargets = (rec.targets || []).filter((t) => t.type === 'app' && Array.isArray(t.actions) && t.actions.indexOf('playtime') >= 0);
            if (playTargets.length) {
                const idle = readAsfIdle();
                const playList = document.createElement('div');
                playList.className = 'stk-play-list';
                playTargets.forEach((pt) => {
                    const row = document.createElement('div');
                    row.className = 'stk-play-row';

                    const info = document.createElement('div');
                    info.className = 'stk-play-info';
                    const link = document.createElement('a');
                    link.href = targetSteamUrl(pt);
                    link.target = '_blank';
                    link.rel = 'noopener noreferrer';
                    link.textContent = (pt.name || ((pt.isDemo ? 'Demo ' : 'App ') + pt.id));
                    link.title = 'AppID: ' + pt.id + (pt.subid ? ' · Package: ' + pt.subid : '');
                    info.appendChild(link);

                    const reqMin = Math.max(1, Math.ceil(Number(pt.minutes) || 30));
                    const activeItem = idle && idle.status === 'running'
                        ? idle.items.find((x) => String(x.id) === String(pt.id) && !x.done)
                        : null;

                    const stPill = document.createElement('span');
                    if (activeItem) {
                        stPill.className = 'spi-pill wait';
                        stPill.setAttribute('data-asf-cd', String(pt.id));
                        stPill.textContent = '挂机中 ' + formatCountdown(activeItem.endAt - now);
                    } else if (pt.removed) {
                        stPill.className = 'spi-pill ok';
                        stPill.textContent = '✔ 已移出库';
                    } else if (pt.played) {
                        stPill.className = 'spi-pill ok';
                        stPill.textContent = '✔ 已挂满';
                    } else {
                        stPill.className = 'spi-pill';
                        stPill.textContent = '需 ' + reqMin + 'm（挂 ' + (reqMin + 1) + 'm）';
                    }
                    info.appendChild(stPill);
                    row.appendChild(info);

                    const acts = document.createElement('div');
                    acts.className = 'stk-play-acts';
                    if (activeItem) {
                        const stopB = document.createElement('button');
                        stopB.type = 'button';
                        stopB.className = 'stk-asf-btn stop';
                        stopB.textContent = '停止挂机';
                        stopB.setAttribute('data-act', 'asf-stop');
                        acts.appendChild(stopB);
                    } else if (!pt.removed) {
                        const playB = document.createElement('button');
                        playB.type = 'button';
                        playB.className = 'stk-asf-btn';
                        playB.textContent = pt.played ? '重新挂时长' : 'ASF 挂时长';
                        playB.title = '自动入库并通过 ASF 挂满 ' + (reqMin + 1) + ' 分钟后停止';
                        playB.setAttribute('data-act', 'asf-play-one');
                        playB.setAttribute('data-url', rec.taskUrl);
                        playB.setAttribute('data-id', String(pt.id));
                        acts.appendChild(playB);
                    }
                    if (!pt.played && !pt.removed) {
                        const doneB = document.createElement('button');
                        doneB.type = 'button';
                        doneB.className = 'stk-asf-btn done';
                        doneB.textContent = '标已挂满';
                        doneB.title = '确认游玩时长已够后，手动标记为已挂满（若正在挂机将同时停止）';
                        doneB.setAttribute('data-act', 'asf-mark-played');
                        doneB.setAttribute('data-url', rec.taskUrl);
                        doneB.setAttribute('data-id', String(pt.id));
                        acts.appendChild(doneB);
                    }
                    if (!pt.removed) {
                        const rmB = document.createElement('button');
                        rmB.type = 'button';
                        rmB.className = 'stk-asf-btn rm';
                        rmB.textContent = '移出库';
                        rmB.title = '手动将该 Demo/免费许可从 Steam 库中移除（需二次确认）';
                        rmB.setAttribute('data-act', 'asf-remove-demo');
                        rmB.setAttribute('data-url', rec.taskUrl);
                        rmB.setAttribute('data-id', String(pt.id));
                        acts.appendChild(rmB);
                    }
                    row.appendChild(acts);
                    playList.appendChild(row);
                });
                bd.appendChild(playList);
            }

            const detail = document.createElement('div');
            detail.className = 'spi-rec-detail';
            detail.setAttribute('data-url', rec.taskUrl);
            detail.hidden = !taskState.open[rec.taskUrl];

            if (rec.targets.length) {
                const chips = document.createElement('div');
                chips.className = 'stk-target-chips';
                rec.targets.forEach((t) => {
                    const link = document.createElement('a');
                    link.className = 'stk-tchip' + (t.origin === 'user' ? ' prot' : '');
                    link.href = targetSteamUrl(t);
                    link.target = '_blank';
                    link.rel = 'noopener noreferrer';
                    link.textContent = taskTargetText(t) + (t.origin === 'user' ? ' · 保护' : '');
                    link.title = t.origin === 'user'
                        ? '自己原本加过的目标，清理时跳过（点击打开 Steam 页面）'
                        : '点击打开 Steam 页面';
                    chips.appendChild(link);
                });
                detail.appendChild(chips);
            } else {
                const emptyT = document.createElement('div');
                emptyT.textContent = '未记录到目标';
                detail.appendChild(emptyT);
            }
            if (rec.note) {
                const note = document.createElement('div');
                note.className = 'stk-rec-note';
                note.textContent = rec.note;
                detail.appendChild(note);
            }
            bd.appendChild(detail);
            card.appendChild(bd);
            box.appendChild(card);
        });

        if (!list.length) {
            const empty = document.createElement('div');
            empty.className = 'stk-empty';
            empty.textContent = all.length
                ? '当前筛选下没有记录，可点击「全部」查看所有任务。'
                : '暂无任务记录。粘贴任务链接执行并存档，或在上方「导入 / 备份」里导入历史 JSON。';
            box.appendChild(empty);
        }
        if (list.length > taskState.limit) {
            const more = document.createElement('button');
            more.type = 'button';
            more.className = 'spi-btn dim spi-more';
            more.textContent = '显示更多（还有 ' + (list.length - taskState.limit) + ' 条）';
            more.setAttribute('data-act', 'task-more');
            box.appendChild(more);
        }
        updateTaskInputMeta();
    }

    function taskMarkDone(url) {
        if (state.busy || !url) return;
        const db = readTaskDb();
        const hit = db.records.find((r) => r.taskUrl === url);
        if (!hit) return;
        taskState.undo = JSON.parse(JSON.stringify(hit));
        hit.completedAt = toLocalIso();
        writeTaskDb(db);
        renderTaskRecords();
        const st = taskRecStatus(hit, Date.now());
        taskMsg('已标记完成：' + formatTaskTitle(url, hit.site) + '（' + st.text + '）', 'good');
        if (ui.task.undoBtn) ui.task.undoBtn.hidden = false;
    }

    function taskDelete(url) {
        if (state.busy || !url) return;
        const db = readTaskDb();
        const hit = db.records.filter((r) => r.taskUrl === url)[0];
        if (!hit) return;
        db.records = db.records.filter((r) => r.taskUrl !== url);
        writeTaskDb(db);
        taskState.undo = JSON.parse(JSON.stringify(hit));
        renderTaskRecords();
        taskMsg('已删除记录：' + url, 'good');
        if (ui.task.undoBtn) ui.task.undoBtn.hidden = false;
    }

    function taskUndo() {
        if (state.busy || !taskState.undo) return;
        const rec = taskState.undo;
        taskState.undo = null;
        const db = readTaskDb();
        upsertTaskRecord(db, rec);
        writeTaskDb(db);
        renderTaskRecords();
        taskMsg('已恢复记录：' + rec.taskUrl, 'good');
    }

    function taskMore() {
        taskState.limit += 50;
        renderTaskRecords();
    }

    function taskStop() {
        taskState.stop = true;
        taskMsg('正在停止，等待当前请求结束...', '');
    }

    async function taskAccountState(needGroup, targets) {
        const us = isTaskCrossOrigin() ? await gmUserState() : await requestUserState();
        let groups = null;
        if (needGroup) groups = await loadMyGroups(cleanState.mySteamId);
        const creatorIds = {};
        const cs = (targets || []).filter((t) => t.type === 'creator');
        for (let i = 0; i < cs.length; i++) creatorIds[String(cs[i].id)] = await resolveCreatorClanId(cs[i].id);
        return { us: us, groups: groups, creatorIds: creatorIds };
    }

    function taskTargetPresent(t, st) {
        const us = st && st.us;
        if (t.type === 'app') {
            return {
                wishlist: us && us.wishlist ? us.wishlist.has(Number(t.id)) : null,
                follow: us && us.followed ? us.followed.has(Number(t.id)) : null,
                playtime: us && us.owned ? us.owned.has(Number(t.id)) : null
            };
        }
        if (t.type === 'curator') {
            return { curator: us && us.curators ? us.curators.has(String(t.id)) : null };
        }
        if (t.type === 'creator') {
            const cid = st && st.creatorIds ? st.creatorIds[String(t.id)] : '';
            if (!us || !us.creators || !cid) return { creator: null };
            return { creator: us.creators.has(String(cid)) };
        }
        const g = st && st.groups;
        if (!g) return { group: null };
        const key = String(t.id);
        return { group: g.set.has(key) || g.set.has(key.toLowerCase()) };
    }

    function originFor(t, db, excludeUrl, present) {
        const sameRec = db.records.find((r) => r.taskUrl === excludeUrl);
        if (sameRec) {
            const prev = (sameRec.targets || []).find((x) => targetKey(x) === targetKey(t));
            if (prev) return prev.origin === 'user' ? 'user' : 'task';
        }
        const keys = t.type === 'app' && Array.isArray(t.actions) && t.actions.length
            ? t.actions
            : Object.keys(present);
        const vals = keys.map((k) => present[k]);
        if (vals.indexOf(false) >= 0) return 'task';
        if (vals.indexOf(null) >= 0) return 'task';
        const used = db.records.some((r) => r.taskUrl !== excludeUrl
            && r.targets.some((x) => targetKey(x) === targetKey(t)));
        return used ? 'task' : 'user';
    }

    async function taskFillTarget(t, st, sid) {
        const p = taskTargetPresent(t, st);
        const cross = isTaskCrossOrigin();
        const jobs = [];
        if (t.type === 'app') {
            (t.actions || []).forEach((a) => {
                if ((a === 'wishlist' || a === 'follow') && p[a] === false) {
                    jobs.push(cross
                        ? gmTaskAction(a === 'wishlist' ? 'addWishlist' : 'follow', t.id, sid)
                        : (a === 'wishlist' ? requestAddWishlist(t.id, sid) : requestFollowStore(t.id, sid)));
                }
            });
        } else if (t.type === 'curator' && p.curator === false) {
            jobs.push(cross ? gmTaskAction('followCurator', t.id, sid) : requestFollowCurator(t.id, sid));
        } else if (t.type === 'creator' && p.creator === false) {
            const cid = (st && st.creatorIds && st.creatorIds[String(t.id)]) || await resolveCreatorClanId(t.id);
            if (!cid) return { calls: 0, failed: ['无法解析创作者主页 clanid：' + t.id] };
            jobs.push(cross ? gmTaskAction('followCurator', cid, sid) : requestFollowCurator(cid, sid));
        } else if (t.type === 'group' && p.group === false) {
            jobs.push(requestJoinGroup(t.id, sid));
        }
        if (!jobs.length) return { calls: 0, failed: [] };
        const rs = await Promise.all(jobs);
        const failed = rs.filter((r) => !r.ok).map((r) => r.reason || '失败');
        return { calls: rs.length, failed: failed };
    }

    function resetTaskRes(title) {
        if (!ui || !ui.task.resCard) return;
        taskState.resFilter = 'all';
        taskState.resStats = { total: 0, success: 0, skipped: 0, fail: 0 };
        if (ui.task.resTitle) ui.task.resTitle.textContent = title || '执行结果';
        if (ui.task.resList) ui.task.resList.textContent = '';
        ui.task.resCard.hidden = false;
        setTaskResFilter('all');
        updateTaskResCounts();
        if (ui.scrolls && ui.scrolls.task) ui.scrolls.task.scrollTop = 0;
    }

    function setTaskResFilter(v) {
        if (['all', 'success', 'skipped', 'fail'].indexOf(v) < 0) v = 'all';
        taskState.resFilter = v;
        if (ui && ui.task.resFilter) {
            $$('[data-act="task-res-filter"]', ui.task.resFilter).forEach((b) => {
                const on = b.getAttribute('data-v') === v;
                b.classList.toggle('on', on);
                b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
        }
        if (ui && ui.task.resList) {
            $$('.stk-tres-row', ui.task.resList).forEach((row) => {
                const st = row.getAttribute('data-state') || '';
                row.hidden = v !== 'all' && st !== v;
            });
        }
    }

    function updateTaskResCounts() {
        if (!ui || !ui.task.resFilter) return;
        const s = taskState.resStats;
        const labels = {
            all: '全部' + (s.total ? ' ' + s.total : ''),
            success: '成功' + (s.success ? ' ' + s.success : ''),
            skipped: '跳过' + (s.skipped ? ' ' + s.skipped : ''),
            fail: '失败' + (s.fail ? ' ' + s.fail : '')
        };
        $$('[data-act="task-res-filter"]', ui.task.resFilter).forEach((b) => {
            const k = b.getAttribute('data-v');
            if (labels[k]) b.textContent = labels[k];
        });
    }

    function appendTaskRes(label, href, statusOrSegments, rowState, detailTitle) {
        if (!ui || !ui.task.resList) return;
        const st = rowState || 'skipped';
        taskState.resStats.total++;
        if (st === 'success') taskState.resStats.success++;
        else if (st === 'fail') taskState.resStats.fail++;
        else taskState.resStats.skipped++;

        const row = document.createElement('div');
        row.className = 'stk-tres-row';
        row.setAttribute('data-state', st);
        row.hidden = taskState.resFilter !== 'all' && st !== taskState.resFilter;

        const a = document.createElement('a');
        a.className = 'stk-tres-link';
        a.href = href || '#';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = label;
        a.title = detailTitle || label;
        row.appendChild(a);

        const badge = document.createElement('span');
        badge.className = 'stk-tres-st';
        if (Array.isArray(statusOrSegments)) {
            statusOrSegments.forEach((seg, idx) => {
                if (idx > 0) {
                    const sep = document.createElement('span');
                    sep.textContent = ' · ';
                    sep.style.color = '#4f708b';
                    badge.appendChild(sep);
                }
                const sp = document.createElement('span');
                sp.textContent = seg.text;
                if (seg.color) sp.style.color = seg.color;
                if (seg.title) sp.title = seg.title;
                badge.appendChild(sp);
            });
        } else {
            badge.textContent = statusOrSegments;
            badge.style.color = st === 'success' ? C_OK : (st === 'fail' ? C_BAD : C_MUTE);
            if (detailTitle) badge.title = detailTitle;
        }
        row.appendChild(badge);

        ui.task.resList.appendChild(row);
        ui.task.resList.scrollTop = ui.task.resList.scrollHeight;
        updateTaskResCounts();
    }

    async function taskCapture() {
        if (state.busy) return;
        const urls = taskUrlsOf(ui.task.input.value);
        if (!urls.length && taskSiteOf(location.href)) urls.push(location.href.split('#')[0]);
        if (!urls.length) return taskMsg('请填入 givee / gamesforfarm 任务链接', 'bad');

        taskState.stop = false;
        resetTaskRes('任务补做与存档结果');
        setBusy(true, 'task');
        setBtnText(ui.task.btnCapture, '正在补做...');
        taskProgress(0, urls.length);
        let made = 0;
        let filled = 0;
        let failed = 0;
        const notes = [];
        try {
            for (let i = 0; i < urls.length; i++) {
                if (taskState.stop) break;
                const url = urls[i];
                taskMsg('正在检测并补做 ' + (i + 1) + '/' + urls.length + '：' + url, '');
                const html = await fetchTaskHtml(url);
                const parsed = html ? parseTaskPage(html, url, Date.now()) : null;
                if (!parsed) {
                    failed++;
                    notes.push(url + '：页面读取失败');
                    appendTaskRes(formatTaskTitle(url, taskSiteOf(url)), url, '✘ 页面读取失败', 'fail', url);
                    continue;
                }
                if (parsed.pendingRedirects && parsed.pendingRedirects.length) {
                    const resolvedList = [];
                    for (let rIdx = 0; rIdx < parsed.pendingRedirects.length; rIdx++) {
                        if (taskState.stop) break;
                        const item = parsed.pendingRedirects[rIdx];
                        taskMsg('正在解析跳转链接 ' + (rIdx + 1) + '/' + parsed.pendingRedirects.length + '...', '');
                        const realUrl = await resolveTaskRedirect(item.href);
                        if (realUrl && foreignLink(realUrl)) continue;
                        const target = realUrl ? targetFromSteamUrl(realUrl, item.actions, item.meta) : null;
                        if (target) resolvedList.push(target);
                        else parsed.masked++;
                        if (rIdx + 1 < parsed.pendingRedirects.length) await sleep(120);
                    }
                    if (resolvedList.length) {
                        parsed.targets = mergeTargets(parsed.targets.concat(resolvedList));
                    }
                }
                if (!parsed.targets.length) {
                    failed++;
                    const reason = parsed.masked
                        ? '任务链接已脱敏（多为已完成任务或未登录），请改用导入 JSON 补录'
                        : '没有识别到四类 Steam 目标';
                    notes.push(url + '：' + reason);
                    appendTaskRes(formatTaskTitle(url, parsed.site), url, parsed.masked ? '✘ 链接已脱敏' : '✘ 无 Steam 目标', 'fail', reason);
                    continue;
                }

                const sid = await steamSessionId();
                const st = sid
                    ? await taskAccountState(parsed.targets.some((t) => t.type === 'group'), parsed.targets)
                    : { us: null, groups: null, creatorIds: {} };
                const db = readTaskDb();
                const rec = normRecord({
                    taskUrl: url,
                    site: parsed.site,
                    kind: parsed.kind,
                    completedAt: parsed.done ? toLocalIso() : '',
                    drawAt: parsed.drawAt,
                    targets: parsed.targets
                });
                rec.note = parsed.masked ? '页面存在脱敏任务，已跳过' : '';

                // 若存在 Demo 挂时长任务，先解析真实 Demo AppID（若原链接指向主游戏页且同时含愿望单/关注，拆分保留主游戏目标）
                const extraDemos = [];
                const demoOwnedMap = new Map();
                for (let pIdx = 0; pIdx < rec.targets.length; pIdx++) {
                    const pt = rec.targets[pIdx];
                    if (pt.type === 'app' && Array.isArray(pt.actions) && pt.actions.indexOf('playtime') >= 0) {
                        taskMsg('正在解析 Demo 信息：App ' + pt.id + '...', '');
                        const dInfo = await resolveDemoInfo(pt.id, !!pt.isDemo);
                        const resolvedId = String(dInfo.appId || pt.id);
                        if (dInfo.owned) demoOwnedMap.set(resolvedId, true);
                        const nonPlayActs = pt.actions.filter((a) => a !== 'playtime');
                        if (dInfo.appId && dInfo.appId !== pt.id && nonPlayActs.length) {
                            extraDemos.push({
                                type: 'app',
                                id: dInfo.appId,
                                actions: ['playtime'],
                                minutes: pt.minutes || 30,
                                isDemo: true,
                                name: dInfo.name || '',
                                subid: dInfo.subid || '',
                                origin: 'task'
                            });
                            pt.actions = nonPlayActs;
                            delete pt.minutes;
                            delete pt.isDemo;
                        } else {
                            if (dInfo.appId && dInfo.appId !== pt.id) pt.id = dInfo.appId;
                            if (dInfo.subid && !pt.subid) pt.subid = dInfo.subid;
                            if (dInfo.name && !pt.name) pt.name = dInfo.name;
                        }
                    }
                }
                rec.targets = mergeTargets(rec.targets.concat(extraDemos));

                const prevRec = db.records.find((r) => r.taskUrl === url);
                const prevTargetMap = new Map();
                if (prevRec) (prevRec.targets || []).forEach((pt) => prevTargetMap.set(targetKey(pt), pt));

                const playQueue = [];
                const wishCatQueue = [];
                let playNeeded = false;
                for (let j = 0; j < rec.targets.length; j++) {
                    if (taskState.stop) break;
                    const t = rec.targets[j];
                    const present = taskTargetPresent(t, st);
                    t.origin = originFor(t, db, url, present);
                    const hasPlay = t.type === 'app' && Array.isArray(t.actions) && t.actions.indexOf('playtime') >= 0;
                    const hasWish = t.type === 'app' && Array.isArray(t.actions) && t.actions.indexOf('wishlist') >= 0;
                    const hasNormalAppAct = t.type !== 'app' || (t.actions || []).some((a) => a === 'wishlist' || a === 'follow');

                    const segs = [];
                    let rowState = 'skipped';
                    let normalOk = true;
                    if (hasNormalAppAct) {
                        if (sid) {
                            const r = await taskFillTarget(t, st, sid);
                            filled += r.calls;
                            if (r.failed.length) {
                                normalOk = false;
                                const ftxt = r.failed.join(' / ');
                                notes.push(taskTargetText(t) + '：' + ftxt);
                                segs.push({ text: '✘ ' + ftxt, color: C_BAD, title: ftxt });
                                rowState = 'fail';
                            } else if (r.calls > 0) {
                                segs.push({ text: '✔ 已补做', color: C_OK });
                                rowState = 'success';
                            } else {
                                segs.push({ text: t.origin === 'user' ? '🛡 原有已保护' : '○ 已完成', color: C_MUTE });
                            }
                        } else {
                            normalOk = false;
                            segs.push({ text: '○ 仅存档（无会话）', color: C_MUTE });
                        }
                    }

                    if (hasWish && t.origin !== 'user' && normalOk && sid) {
                        wishCatQueue.push(String(t.id));
                    }

                    if (hasPlay) {
                        const prevT = prevTargetMap.get(targetKey(t));
                        if (prevT && prevT.played) {
                            t.played = true;
                            segs.push({ text: '○ 已标挂满·跳过', color: C_MUTE });
                        } else {
                            playNeeded = true;
                            const extraOwned = !!demoOwnedMap.get(String(t.id));
                            const addRes = await addDemoToLibrary(t, st, sid, extraOwned);
                            if (addRes.ok) {
                                t.removed = false;
                                if (!addRes.already) filled++;
                                segs.push({ text: addRes.already ? '○ 已在库中' : '✔ 已入库', color: addRes.already ? C_MUTE : C_OK });
                                if (!addRes.already && rowState !== 'fail') rowState = 'success';
                                playQueue.push(t);
                            } else {
                                notes.push(taskTargetText(t) + '：' + addRes.reason);
                                segs.push({ text: '✘ ' + addRes.reason, color: C_BAD, title: addRes.reason });
                                rowState = 'fail';
                            }
                        }
                    }

                    appendTaskRes(taskTargetText(t), targetSteamUrl(t), segs.length === 1 && !hasPlay ? segs[0].text : segs, rowState,
                        segs.map((s) => s.title || s.text).join(' · '));
                    await sleep(CFG.taskGap);
                }
                upsertTaskRecord(db, rec);
                writeTaskDb(db);

                const wishCatOn = readWishCatEnabled();
                const wishCatName = readWishCat();
                if (wishCatOn && wishCatQueue.length && wishCatName && sid && !taskState.stop) {
                    taskMsg('正在将 ' + wishCatQueue.length + ' 款愿望单归入「' + wishCatName + '」类别...', '');
                    const catRes = await assignWishlistCategory(wishCatQueue, wishCatName);
                    if (catRes.ok && !catRes.skipped) {
                        appendTaskRes('愿望单归类「' + wishCatName + '」（' + catRes.count + ' 款）',
                            'https://store.steampowered.com/wishlist/',
                            catRes.created ? '✔ 已新建类别并归类' : '✔ 已归类', 'success');
                    } else if (!catRes.ok) {
                        notes.push('愿望单归类「' + wishCatName + '」失败：' + catRes.reason);
                        appendTaskRes('愿望单归类「' + wishCatName + '」',
                            'https://store.steampowered.com/wishlist/',
                            '✘ ' + catRes.reason, 'fail', catRes.reason);
                    }
                }

                if (playNeeded && !asfConfigured()) {
                    const tip = '检测到挂时长任务，但尚未配置 ASF IPC，请前往「设置」配置后在任务卡片点击「ASF 挂时长」';
                    notes.push(tip);
                    appendTaskRes('ASF 自动挂时长', url, '✘ 未配置 ASF IPC（请前往设置页）', 'fail', tip);
                } else if (playQueue.length && !taskState.stop) {
                    const playRes = await startAsfIdle(url, playQueue);
                    if (playRes.ok) {
                        const maxM = Math.max.apply(null, playRes.items.map((x) => x.targetMin));
                        appendTaskRes('ASF 自动挂时长（' + playRes.items.map((x) => x.id).join(', ') + '）', url,
                            '✔ 已开始挂机 · ' + maxM + ' 分钟后自动停止', 'success');
                    } else {
                        notes.push('ASF 启动挂机失败：' + playRes.reason);
                        appendTaskRes('ASF 自动挂时长', url, '✘ ' + playRes.reason, 'fail', playRes.reason);
                    }
                }
                made++;
                taskProgress(i + 1, urls.length);
            }
            renderTaskRecords();
            const msg = '存档 ' + made + ' 条，补做 ' + filled + ' 个动作，失败 ' + failed + ' 条';
            taskMsg(notes.length ? msg + '；' + notes.slice(0, 3).join(' | ') : msg, failed || notes.length ? 'bad' : 'good');
        } finally {
            setBtnText(ui.task.btnCapture, '执行任务并存档');
            setBusy(false, 'task');
            taskProgress(0, 0);
        }
    }

    async function taskUndoTarget(t, sid, userState, groupCtx, opts) {
        const cross = isTaskCrossOrigin();
        const segments = [];
        let resultState = 'skipped';
        let href = targetSteamUrl(t);

        if (t.type === 'app') {
            const acts = Array.isArray(t.actions) && t.actions.length ? t.actions : ['wishlist'];
            const hasWish = acts.indexOf('wishlist') >= 0;
            const hasFollow = acts.indexOf('follow') >= 0;
            const hasPlay = acts.indexOf('playtime') >= 0;
            if (hasPlay) {
                if (opts && opts.removeDemo && !t.removed) {
                    const idle = readAsfIdle();
                    if (idle && idle.status === 'running' && idle.items.some((x) => String(x.id) === String(t.id) && !x.done)) {
                        await stopAsfIdle(true);
                    }
                    const rmRes = await removeDemoFromLibrary(t, sid);
                    if (rmRes.ok) {
                        t.removed = true;
                        if (rmRes.subid) t.subid = rmRes.subid;
                        segments.push({
                            text: rmRes.alreadyRemoved ? '库中 ○ 已不在库' : '移出库 ✔ 已移除',
                            color: rmRes.alreadyRemoved ? C_MUTE : C_OK
                        });
                        if (!rmRes.alreadyRemoved) resultState = 'success';
                    } else {
                        segments.push({ text: '移出库 ✘ ' + rmRes.reason, color: C_BAD, title: rmRes.reason });
                        resultState = 'fail';
                    }
                } else if (!hasWish && !hasFollow) {
                    segments.push({ text: t.removed ? '✔ 已移出库' : '○ 保留在库中', color: C_MUTE });
                }
            }
            const inWishlist = !userState || !userState.wishlist || userState.wishlist.has(Number(t.id));
            const isFollowed = !userState || !userState.followed || userState.followed.has(Number(t.id));

            const wishJob = hasWish
                ? (inWishlist
                    ? (cross ? gmTaskAction('removeWishlist', t.id, sid) : requestRemoveWishlist(t.id, sid))
                    : Promise.resolve({ ok: true, skipped: true }))
                : Promise.resolve(null);
            const followJob = hasFollow
                ? (isFollowed
                    ? (cross ? gmTaskAction('unfollow', t.id, sid) : requestUnfollowStore(t.id, sid))
                    : Promise.resolve({ ok: true, untouched: true }))
                : Promise.resolve(null);

            const [wish, follow] = await Promise.all([wishJob, followJob]);
            if (wish) {
                if (wish.ok && wish.skipped) {
                    segments.push({ text: '愿望单 ○ 不在', color: C_MUTE });
                } else if (wish.ok) {
                    segments.push({ text: '愿望单 ✔ 已移除', color: C_OK });
                    if (resultState !== 'fail') resultState = 'success';
                } else {
                    segments.push({ text: '愿望单 ✘ ' + wish.reason, color: C_BAD, title: wish.reason });
                    resultState = 'fail';
                }
            }
            if (follow) {
                if (follow.ok && follow.untouched) {
                    segments.push({ text: '关注 ○ 未关注', color: C_MUTE });
                } else if (follow.ok) {
                    segments.push({ text: '关注 ✔ 已取消', color: C_OK });
                    if (resultState !== 'fail') resultState = 'success';
                } else {
                    segments.push({ text: '关注 ✘ ' + follow.reason, color: C_BAD, title: follow.reason });
                    resultState = 'fail';
                }
            }
        } else if (t.type === 'curator') {
            const isFollowed = !userState || !userState.curators || userState.curators.has(String(t.id));
            if (!isFollowed) {
                segments.push({ text: '关注 ○ 未关注', color: C_MUTE });
            } else {
                const res = cross ? await gmTaskAction('unfollowCurator', t.id, sid) : await requestUnfollowCurator(t.id, sid);
                if (res.ok) {
                    segments.push({ text: '关注 ✔ 已取消', color: C_OK });
                    resultState = 'success';
                } else {
                    segments.push({ text: '关注 ✘ ' + res.reason, color: C_BAD, title: res.detail || res.reason });
                    resultState = 'fail';
                }
            }
        } else if (t.type === 'creator') {
            const cid = await resolveCreatorClanId(t.id);
            if (!cid) {
                segments.push({ text: '关注 ✘ 创作者主页无法解析', color: C_BAD, title: '无法解析创作者主页 clanid：' + t.id });
                resultState = 'fail';
            } else {
                const isFollowed = !userState || !userState.creators || userState.creators.has(String(cid));
                if (!isFollowed) {
                    segments.push({ text: '关注 ○ 未关注', color: C_MUTE });
                } else {
                    const res = cross ? await gmTaskAction('unfollowCurator', cid, sid) : await requestUnfollowCurator(cid, sid);
                    if (res.ok) {
                        segments.push({ text: '关注 ✔ 已取消', color: C_OK });
                        resultState = 'success';
                    } else {
                        segments.push({ text: '关注 ✘ ' + res.reason, color: C_BAD, title: res.detail || res.reason });
                        resultState = 'fail';
                    }
                }
            }
        } else if (t.type === 'group') {
            const target = { type: 'group', id: String(t.id), url: href, label: String(t.id) };
            const gr = await cleanGroupTarget(target, groupCtx || { loaded: false, myGroups: null }, (m) => taskMsg(m, ''));
            href = target.url;
            gr.segments.forEach((s) => segments.push(s));
            resultState = gr.state;
        }

        const failTexts = segments.filter((s) => s.color === C_BAD).map((s) => s.text.replace(/^.*?✘\s*/, ''));
        return {
            ok: resultState !== 'fail',
            state: resultState,
            segments: segments,
            href: href,
            reason: failTexts.join(' / ')
        };
    }

    async function taskClean(targetUrl) {
        if (state.busy) return;
        try {
            const now = Date.now();
            const db = readTaskDb();
            const single = typeof targetUrl === 'string' && targetUrl.trim() ? targetUrl.trim() : '';
            const due = db.records.filter((r) => {
                if (single && r.taskUrl !== single) return false;
                const at = cleanableAt(r);
                return at !== null && at <= now;
            });
            if (!due.length) return taskMsg(single ? '该任务尚未到期或已不存在' : '没有到期的任务记录', single ? 'bad' : '');

            const isTargetBlocked = (rec, t) => {
                if (t.origin === 'user') return true;
                return db.records.some((r) => {
                    if (r.taskUrl === rec.taskUrl) return false;
                    const at = cleanableAt(r);
                    if (at !== null && at <= now) return false;
                    return r.targets.some((x) => targetKey(x) === targetKey(t));
                });
            };

            const isPlaytimeOnly = (t) => t.type === 'app'
                && Array.isArray(t.actions) && t.actions.length > 0
                && t.actions.every((a) => a === 'playtime');

            let willUndo = 0;
            let willSkip = 0;
            due.forEach((rec) => {
                (rec.targets || []).forEach((t) => {
                    if (isPlaytimeOnly(t) || isTargetBlocked(rec, t)) willSkip++;
                    else willUndo++;
                });
            });

            const confirmTitle = single ? '确认清理单个到期任务' : '确认清理全部到期任务';
            const confirmText = single
                ? '确定清理到期任务「' + formatTaskTitle(due[0].taskUrl, due[0].site) + '」？\n'
                    + '将撤销 ' + willUndo + ' 个目标' + (willSkip ? '（跳过 ' + willSkip + ' 个保护/未到期复用目标）' : '')
                    + '，并删除此条任务记录。'
                : '确定清理全部 ' + due.length + ' 条到期任务？\n'
                    + '共 ' + (willUndo + willSkip) + ' 个目标：将撤销 ' + willUndo + ' 个'
                    + (willSkip ? '，跳过 ' + willSkip + ' 个保护/未到期复用目标' : '')
                    + '，并删除对应任务记录。';
            const ok = await confirmBox(confirmText, confirmTitle);
            if (!ok) return;

            taskMsg('正在读取 Steam 登录状态...', '');
            const sid = await steamSessionId();
            if (!sid) return taskMsg('错误：未找到 Steam 登录状态（任务站页面需能读取商店页会话）', 'bad');

            taskState.stop = false;
            cleanState.lastGroupsError = '';
            resetTaskRes(single ? '清理结果 · ' + formatTaskTitle(due[0].taskUrl, due[0].site) : '到期任务清理结果');
            setBusy(true, 'task');
            setBtnText(ui.task.btnClean, '正在清理...');

            const allDueTargets = [];
            due.forEach((rec) => (rec.targets || []).forEach((t) => allDueTargets.push(t)));
            const needStoreState = allDueTargets.some((t) => t.type === 'app' || t.type === 'curator' || t.type === 'creator');
            taskMsg('正在读取当前账户状态...', '');
            const userState = needStoreState ? (isTaskCrossOrigin() ? await gmUserState() : await requestUserState()) : null;
            const groupCtx = { loaded: false, myGroups: null };

            // 检测本次清理涉及的挂时长 Demo 是否仍在库中；若仍在库，弹窗让用户确认是否一并移出
            let removeDemosInClean = false;
            const demoCandidates = [];
            const seenDemoIds = new Set();
            due.forEach((rec) => {
                (rec.targets || []).forEach((t) => {
                    if (t.type === 'app' && Array.isArray(t.actions) && t.actions.indexOf('playtime') >= 0
                        && !t.removed && !isTargetBlocked(rec, t) && !seenDemoIds.has(String(t.id))) {
                        seenDemoIds.add(String(t.id));
                        demoCandidates.push(t);
                    }
                });
            });
            if (demoCandidates.length) {
                taskMsg('正在检查挂时长 Demo 是否仍在 Steam 库中...', '');
                const licCtx = {};
                const stillInLib = [];
                for (let di = 0; di < demoCandidates.length; di++) {
                    if (await isDemoStillInLibrary(demoCandidates[di], userState, licCtx)) {
                        stillInLib.push(demoCandidates[di]);
                    }
                }
                if (stillInLib.length) {
                    const demoLines = stillInLib.map((d) => '• ' + (d.name ? d.name + ' (' + d.id + ')' : 'Demo ' + d.id)).join('\n');
                    removeDemosInClean = await confirmBox(
                        '检测到以下挂时长 Demo 仍在 Steam 库中：\n' + demoLines
                        + '\n\n是否在清理任务的同时将其从 Steam 库中移出？\n（点击「确定」将自动停止挂机并移出库；点击「取消」则保留在库中，仅清理其他任务项）',
                        '确认是否将 Demo 移出库'
                    );
                }
            }

            let undone = 0;
            let skipped = 0;
            let failed = 0;
            const notes = [];
            const total = due.reduce((n, r) => n + r.targets.length, 0);
            let done = 0;
            taskProgress(0, total);
            try {
                for (let i = 0; i < due.length; i++) {
                    if (taskState.stop) break;
                    const rec = due[i];
                    for (let j = 0; j < rec.targets.length; j++) {
                        if (taskState.stop) break;
                        const t = rec.targets[j];
                        done++;
                        taskMsg('正在清理到期任务 ' + done + '/' + total + ' · ' + taskTargetText(t), '');
                        const isUserOrigin = t.origin === 'user';
                        const blocked = isTargetBlocked(rec, t);
                        if (blocked) {
                            skipped++;
                            appendTaskRes(taskTargetText(t), targetSteamUrl(t),
                                isUserOrigin ? '🛡 自己原有·跳过' : '○ 仍有未到期任务', 'skipped');
                            taskProgress(done, total);
                            continue;
                        }
                        const r = await taskUndoTarget(t, sid, userState, groupCtx, { removeDemo: removeDemosInClean });
                        if (r.state === 'success') undone++;
                        else if (r.state === 'fail') {
                            failed++;
                            notes.push(taskTargetText(t) + '：' + (r.reason || '撤销失败'));
                        } else {
                            skipped++;
                        }
                        appendTaskRes(taskTargetText(t), r.href || targetSteamUrl(t), r.segments, r.state);
                        await sleep(CFG.taskGap);
                        taskProgress(done, total);
                    }
                    const at = db.records.findIndex((r) => r.taskUrl === rec.taskUrl);
                    if (at >= 0) db.records.splice(at, 1);
                    writeTaskDb(db);
                }
                renderTaskRecords();
                const msg = '清理完成：撤销 ' + undone + ' 个，无需处理/跳过 ' + skipped + ' 个，失败 ' + failed + ' 个，删除 ' + due.length + ' 条任务记录';
                taskMsg(notes.length ? msg + '；' + notes.slice(0, 3).join(' | ') : msg, failed ? 'bad' : 'good');
            } finally {
                setBtnText(ui.task.btnClean, '清理到期');
                setBusy(false, 'task');
                taskProgress(0, 0);
            }
        } catch (e) {
            taskMsg('清理异常：' + (e && e.message ? e.message : String(e)), 'bad');
        }
    }

    // --- 挂载与监听 ---
    function ensureUI() {
        if (SKIP_PATH.test(location.pathname)) {
            if (ui) ui.host.hidden = true;
            return;
        }
        if (ui && !document.body.contains(ui.host)) ui = null;
        if (ui && !ui.shadow.getElementById('steam-cleaner-panel')) {
            ui.shadow.appendChild(ui.panel);
        }
        if (ui && !ui.shadow.getElementById('steam-toggle-panel-btn')) {
            ui.shadow.insertBefore(ui.fab, ui.shadow.firstChild);
        }
        if (!ui) buildUI();
        ui.host.hidden = false;

        const curHref = location.href.split('#')[0];
        if (pageCtx.href !== curHref) {
            refreshPageContext(state.open);
            if (state.open && state.tab === 'ignore') checkPageIgnored();
        }
    }

    function mount() {
        ensureUI();
        let scheduled = false;
        const schedule = () => {
            if (scheduled) return;
            scheduled = true;
            requestAnimationFrame(() => {
                scheduled = false;
                ensureUI();
            });
        };
        const observer = new MutationObserver(schedule);
        observer.observe(document.body, { childList: true, subtree: true });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) observer.disconnect();
            else {
                observer.observe(document.body, { childList: true, subtree: true });
                ensureUI();
                tickAsfIdle();
            }
        });
        window.addEventListener('popstate', schedule);
        window.addEventListener('hashchange', schedule);
        tickAsfIdle();
        setInterval(() => {
            ensureUI();
            tickAsfIdle();
        }, 1000);
    }

    if (document.body) mount();
    else document.addEventListener('DOMContentLoaded', mount);
})();
