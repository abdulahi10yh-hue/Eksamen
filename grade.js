'use strict';
window.trainingGrade = function(points, total) {
  if (!(total > 0) || !Number.isFinite(points) || points < 0 || points > total) return '';
  const scale = [[85,'A'],[75,'B'],[60,'C'],[50,'D'],[40,'E'],[0,'F · stryk']];
  const letter = scale.find(([minimum]) => 100 * points >= minimum * total)[1];
  const percent = (100 * points / total).toLocaleString('nb-NO',{maximumFractionDigits:2});
  return 'Treningskarakter '+letter+' ('+percent+' %)';
};
